export const ROUTES = {
  HOME: '/',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  TEST: '/test',
  PRICING: '/pricing'
} as const;

export const LANGUAGES = {
  TR: 'tr',
  EN: 'en',
  DE: 'de',
  FR: 'fr'
} as const;

// Default language used across the app
export const DEFAULT_LANGUAGE = 'tr' as const;

export const STORAGE_KEYS = {
  LANGUAGE: 'edep_language',
  USER: 'edep_user',
  TOKEN: 'edep_token',
  USER_LANGUAGE: 'edep_user_language',
  TEST_SESSION: 'edep_test_session'
} as const;

// General test-related configuration values
export const TEST_CONFIG = {
  BASIC_TEST_QUESTIONS: 100,
  AI_REPORT_INTERVAL: 20
} as const;

export const PRICING = [
  {
    name: 'Başlangıç',
    description: 'Temel analiz ve öneriler',
    price: '₺99',
    features: [
      'Temel ilişki analizi',
      'Kişiselleştirilmiş öneriler',
      'E-posta desteği',
      '1 ay erişim'
    ],
    featured: false
  },
  {
    name: 'Premium',
    description: 'Kapsamlı analiz ve sürekli destek',
    price: '₺199',
    features: [
      'Gelişmiş ilişki analizi',
      'Detaylı raporlar',
      'Öncelikli destek',
      '3 ay erişim',
      'Özel danışmanlık'
    ],
    featured: true
  },
  {
    name: 'Pro',
    description: 'Tam kapsamlı çözüm',
    price: '₺299',
    features: [
      'Tüm analiz türleri',
      'Sınırsız rapor',
      '7/24 destek',
      '1 yıl erişim',
      'Özel danışmanlık',
      'Grup terapisi'
    ],
    featured: false
  }
];
