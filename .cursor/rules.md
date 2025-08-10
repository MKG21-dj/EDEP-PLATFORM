## EDEP Kuralları (V1)

- Çekirdek mantık Next.js uygulaması ve worker içinde. n8n kullanılmaz.
  - PII (kişisel veri) dışa çıkmaz; yalnızca kimlikler/ID’ler gönderilir.
  - Dış sistem çağrıları idempotent; retry güvenli.

- V1 kapsamı:
  - Auth (Supabase Auth), 100 + 500 soru, cevap kaydı
  - AI analiz (OpenAI), HTML → PDF (Playwright)
  - PDF’in S3 uyumlu depoya yüklenmesi, e‑posta bildirimi (n8n tetikler)
  - Admin panel: soru/içerik/i18n yönetimi
  - Çoklu dil (TR + EN), gecelik cohort istatistiği (job)

- Kapsam dışı talepler (V2+): partner modülü, mobil, gelişmiş grafikler, ağır medya içerikleri.
  - Kapsam dışına çıkma isteği gelirse: uygulanmaz, PR açıklamasına “Out of Scope (V1)” başlığıyla TODO olarak eklenir.

- SSOT: Veritabanı şemasının tek kaynağı Prisma’dır. Migration’lar üzerinden değiştir.

- Tip güvenliği: Uçtan uca type-safe, API ve job payload’larında Zod/TS tipleri kullanılır.

### PR Politikası (metinsel kontrolller)
- Her PR açıklamasında şu şablon zorunlu:
  - Scope: V1 | V2+ (gerekçeyle)
  - Data Handling: PII yok / Sadece ID gönderiliyor (açık ifade)
  - DB Impact: Prisma migration / yok
  - i18n: yeni anahtarlar eklendi mi?
  - Jobs: idempotent mi? retry politikası ne?

- Bot/Reviewer notu (metinsel uyarı):
  - Eğer “Scope: V1” iken V1 kapsamı dışı değişiklik varsa uyar: “Scope violation: Out of V1. Please convert to TODO and remove change.”
  - PII akışı tespit edilirse uyar: “PII detected. Only IDs allowed to leave the app boundary.”
