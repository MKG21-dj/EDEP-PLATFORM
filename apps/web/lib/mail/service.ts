import nodemailer from 'nodemailer';

type SendMeta = {
  type: 'report_ready' | 'welcome';
  correlationId?: string;
};

export class MailService {
  private primary = this.createTransport({
    host: process.env.EMAIL_SMTP_HOST,
    port: Number(process.env.EMAIL_SMTP_PORT || 0),
    secure: String(process.env.EMAIL_SECURE) === 'true',
    auth: process.env.EMAIL_USER
      ? { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
      : undefined,
  });

  private fallback = process.env.EMAIL2_SMTP_HOST
    ? this.createTransport({
        host: process.env.EMAIL2_SMTP_HOST,
        port: Number(process.env.EMAIL2_SMTP_PORT || 0),
        secure: String(process.env.EMAIL2_SECURE) === 'true',
        auth: process.env.EMAIL2_USER
          ? { user: process.env.EMAIL2_USER, pass: process.env.EMAIL2_PASS }
          : undefined,
      })
    : undefined;

  private createTransport(opts: any) {
    return nodemailer.createTransport({
      ...opts,
      pool: true,
      maxConnections: 5,
      maxMessages: 100,
      connectionTimeout: 10_000,
    });
  }

  private async sendWithRetry(mail: nodemailer.SendMailOptions, attempt = 1): Promise<void> {
    const maxAttempts = 4;
    const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const backoff = Math.min(2 ** attempt * 250, 5000);
    try {
      await this.primary.sendMail(mail);
      return;
    } catch (err) {
      if (attempt < maxAttempts) {
        await delay(backoff);
        return this.sendWithRetry(mail, attempt + 1);
      }
      if (this.fallback) {
        await this.fallback.sendMail(mail);
        return;
      }
      throw err;
    }
  }

  async sendTransactional(
    to: string,
    subject: string,
    html: string,
    text: string,
    meta: SendMeta
  ) {
    if (process.env.NODE_ENV === 'production' && process.env.EMAIL_DNS_VERIFIED !== 'true') {
      throw new Error('Email DNS records not verified (SPF/DKIM/DMARC). Sending blocked.');
    }

    // PII guard: do not allow certain tokens in payload
    if (/password|tc\s?kimlik|ssn/i.test(html + text)) {
      throw new Error('PII content detected in email payload');
    }

    const from = process.env.EMAIL_FROM || 'EDEP <noreply@edep.local>';
    await this.sendWithRetry({ from, to, subject, html, text, headers: { 'x-edep-type': meta.type, 'x-corr-id': meta.correlationId || '' } });
  }
}


