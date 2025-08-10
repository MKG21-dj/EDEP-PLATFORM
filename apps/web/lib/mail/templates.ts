type Locale = 'tr' | 'en';

export function reportReady(locale: Locale, link: string) {
  const subject = locale === 'tr' ? '[EDEP] Raporun hazır' : '[EDEP] Your report is ready';
  const title = locale === 'tr' ? 'Raporun hazır' : 'Your report is ready';
  const action = locale === 'tr' ? 'Raporu görüntüle' : 'View report';
  const html = `
    <h2>${title}</h2>
    <p>${locale === 'tr' ? 'Güvenli bağlantı ile raporuna erişebilirsin.' : 'Access your report via the secure link.'}</p>
    <p><a href="${link}">${action}</a></p>
  `;
  const text = `${title}\n${link}`;
  return { subject, html, text };
}

export function welcome(locale: Locale) {
  const subject = locale === 'tr' ? '[EDEP] Hoş geldin' : '[EDEP] Welcome';
  const html = `<h2>${locale === 'tr' ? 'Hoş geldin' : 'Welcome'}</h2>`;
  const text = locale === 'tr' ? 'Hoş geldin' : 'Welcome';
  return { subject, html, text };
}


