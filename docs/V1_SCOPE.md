# EDEP V1 — Genel Tanım ve Kapsam

## Proje Adı
EDEP (Evlilik Değerlendirme Platformu)

## V1 Kapsamı
- Kullanıcı kaydı + giriş (Supabase Auth)
- 100 soruluk test (giriş testi)
- 500 soruluk test (derin analiz testi)
- Cevapların kaydedilmesi
- AI ile analiz raporu üretimi (HTML + PDF)
- PDF raporun S3 uyumlu depoya yüklenmesi
- e-posta ile rapor bildirim linki gönderilmesi (n8n tetikleyecek)
- Admin panel: Soru yönetimi, içerik yönetimi, dil yönetimi (i18n)
- Çoklu dil desteği (TR + EN başlangıç)
- Gecelik batch job ile “benzer kullanıcı grubu” istatistiği üretimi
- Loglama, audit ve metrik takibi

## Kapsam Dışı (V2+)
- Partner modülü, mobil uygulama, gelişmiş grafikler, video/PDF içerik entegrasyonu

## Teknoloji Yığını
- Next.js (App Router) + TypeScript + TailwindCSS
- PostgreSQL (Prisma ORM)
- Supabase Auth (giriş/kayıt)
- Redis + BullMQ (kuyruk sistemi)
- OpenAI API (AI analiz)
- HTML → PDF (Playwright)
- S3 uyumlu depolama (Supabase Storage veya MinIO)
- n8n (sadece e-posta/SMS/3rd party tetikleyici)
- Observability: HTTP log, job metrics, error tracking

## Mimari Notlar
- Çekirdek mantık n8n’de değil; n8n yalnızca tetikleyici/bağlayıcı
- PII (kişisel veri) n8n’ye gitmez, sadece ID gönderilir
- DB şema tek kaynak (SSOT)
- Tüm süreç tip güvenli (type-safe)

MD
