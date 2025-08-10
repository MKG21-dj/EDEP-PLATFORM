export default function DNSChecklist() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold mb-6">E-posta DNS Doğrulama Checklist</h1>
      <ol className="list-decimal space-y-4 pl-6">
        <li>
          <strong>SPF TXT</strong>: <code>v=spf1 include:&lt;smtp_saglayici&gt; ~all</code>
        </li>
        <li>
          <strong>DKIM TXT</strong>: Sağlayıcının verdiği <code>&lt;selector&gt;._domainkey</code> kaydını ekleyin
        </li>
        <li>
          <strong>DMARC TXT</strong>: <code>_dmarc: v=DMARC1; p=none; rua=mailto:dmarc@domain</code>
        </li>
      </ol>
      <p className="mt-6 text-gray-700">
        Üretimde e-posta gönderimi için bu kayıtların doğrulanması zorunludur.
      </p>
    </main>
  );
}


