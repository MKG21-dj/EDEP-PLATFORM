'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useI18n } from '@/i18n/provider';
import { LANGUAGES, PRICING, ROUTES } from '@/constants';
import { CheckCircle2, Shield, Brain, Globe, Users, ArrowRight, Star, PlayCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function HomePage() {
  const { t, language, setLanguage } = useI18n();
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const videoRefLeft = useRef<HTMLVideoElement>(null!);
  const videoRefCenter = useRef<HTMLVideoElement>(null!);
  const videoRefRight = useRef<HTMLVideoElement>(null!);
  const [isPlayingLeft, setIsPlayingLeft] = useState(false);
  const [isPlayingCenter, setIsPlayingCenter] = useState(false);
  const [isPlayingRight, setIsPlayingRight] = useState(false);

  const handleVideoPlay = (
    videoRef: React.RefObject<HTMLVideoElement>,
    setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Image src="/logo.svg" alt="EDEP" width={32} height={32} />
              <span className="text-2xl font-bold">EDEP</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8 text-gray-600">
              <a className="hover:text-gray-900" href="#">Ürün</a>
              <a className="hover:text-gray-900" href="#">Çözümler</a>
              <a className="hover:text-gray-900" href="#">Kaynaklar</a>
              <a className="hover:text-gray-900" href="#">Şirket</a>
              <Link className="hover:text-gray-900" href={ROUTES.PRICING}>Fiyatlandırma</Link>
            </div>
            <div className="flex items-center gap-6">
              <Link href={ROUTES.LOGIN} className="text-gray-600 hover:text-gray-900">Giriş yapmak</Link>
              <Link href={ROUTES.PRICING}>
                <Button className="rounded-full bg-[var(--parliament)] text-white hover:brightness-95 px-5 py-2">Bir demo rezervasyonu yapın</Button>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section with image background */}
      <section className="relative min-h-[70vh] flex items-center justify-center hero-bg text-white">
        <div className="container mx-auto px-4 text-center relative z-10 pt-12 md:pt-20 lg:pt-28">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="whitespace-nowrap text-[36px] md:text-[52px] lg:text-[60px] font-medium tracking-tight mb-8 leading-[1.05] text-white">
                Evliliğinizi anlayın, geleceğinizi şekillendirin
              </motion.h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
                Yapay zeka destekli analizlerle ilişkinizin derinliklerine inin. Tamamen anonim, güvenli ve kişiselleştirilmiş.
              </p>
              
              <div className="flex justify-center items-center mt-10 md:mt-14 lg:mt-20 mb-20">
                <Link href={ROUTES.TEST}>
                  <Button size="lg" className="rounded-full text-base md:text-lg px-8 md:px-10 py-5 bg-[var(--accent-pink)] hover:brightness-95 text-white shadow-lg shadow-black/20">
                    Ücretsiz Test Başlat
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works should come BEFORE videos → move videos below by placing this section later; here we keep videos, but positioning is already after hero in code. */}
      {/* Three videos section (center = genel tanıtım) */}
      <section className="w-full video-bg py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Married */}
            <div>
              <Card className="h-full bg-white/90 backdrop-blur-sm border-0 shadow-xl">
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-bold text-gray-900">Evli Çiftler</CardTitle>
                  <CardDescription className="text-gray-600">İlişkinizi derinlemesine analiz edin</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4">
                    <video
                      ref={videoRefLeft}
                      className="w-full h-full object-cover cursor-pointer"
                      onClick={() => handleVideoPlay(videoRefLeft, setIsPlayingLeft)}
                      muted
                      loop
                    >
                      <source src="/videos/married-couples.mp4" type="video/mp4" />
                    </video>
                    {!isPlayingLeft && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <PlayCircle className="w-16 h-16 text-white" />
                      </div>
                    )}
                  </div>
                  <p className="text-gray-600 mb-4">Evliliğinizin güçlü ve zayıf yönlerini keşfedin</p>
                  <Button className="w-full bg-[var(--parliament)] text-white hover:brightness-95">
                    Başla
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* General */}
            <div>
              <Card className="h-full bg-white/90 backdrop-blur-sm border-0 shadow-xl">
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-bold text-gray-900">Genel Tanıtım</CardTitle>
                  <CardDescription className="text-gray-600">Platformumuzu keşfedin</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4">
                    <video
                      ref={videoRefCenter}
                      className="w-full h-full object-cover cursor-pointer"
                      onClick={() => handleVideoPlay(videoRefCenter, setIsPlayingCenter)}
                      muted
                      loop
                    >
                      <source src="/videos/general-overview.mp4" type="video/mp4" />
                    </video>
                    {!isPlayingCenter && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <PlayCircle className="w-16 h-16 text-white" />
                      </div>
                    )}
                  </div>
                  <p className="text-gray-600 mb-4">EDEP platformunun nasıl çalıştığını öğrenin</p>
                  <Button className="w-full bg-[var(--parliament)] text-white hover:brightness-95">
                    İzle
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Dating */}
            <div>
              <Card className="h-full bg-white/90 backdrop-blur-sm border-0 shadow-xl">
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-bold text-gray-900">Dating Çiftler</CardTitle>
                  <CardDescription className="text-gray-600">İlişkinizin geleceğini değerlendirin</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4">
                    <video
                      ref={videoRefRight}
                      className="w-full h-full object-cover cursor-pointer"
                      onClick={() => handleVideoPlay(videoRefRight, setIsPlayingRight)}
                      muted
                      loop
                    >
                      <source src="/videos/dating-couples.mp4" type="video/mp4" />
                    </video>
                    {!isPlayingRight && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <PlayCircle className="w-16 h-16 text-white" />
                      </div>
                    )}
                  </div>
                  <p className="text-gray-600 mb-4">Evlilik kararınızı destekleyin</p>
                  <Button className="w-full bg-[var(--parliament)] text-white hover:brightness-95">
                    Başla
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Nasıl Çalışır?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Sadece birkaç dakika içinde ilişkinizin derinliklerine inin ve geleceğinizi şekillendirin.
            </p>
          </div>

          {[
            {
              mediaOn: 'left' as const,
              title: 'Tüm yanıtlar tek yerden senkronize',
              desc: 'Her iki partner de aynı anda testi tamamlar ve sonuçlar anında senkronize olur.',
              mediaSrc: '/how/how-1.jpg',
              bullets: [
                'Gerçek zamanlı senkronizasyon',
                'Eşzamanlı test tamamlama',
                'Anında sonuç paylaşımı'
              ]
            },
            {
              mediaOn: 'right' as const,
              title: 'Planı seçin, hemen başlayın',
              desc: 'Size en uygun test planını seçin ve hemen analiz sürecine başlayın.',
              mediaSrc: '/how/how-2.jpg',
              bullets: [
                'Kişiselleştirilmiş test planları',
                'Hızlı başlangıç süreci',
                'Esnek plan seçenekleri'
              ]
            },
            {
              mediaOn: 'left' as const,
              title: 'Analiz ve öneriler tek panelde',
              desc: 'Detaylı analizler ve kişiselleştirilmiş öneriler tek bir panelde sunulur.',
              mediaSrc: '/how/how-3.jpg',
              bullets: [
                'Kapsamlı analiz raporları',
                'Kişiselleştirilmiş öneriler',
                'Tek panel yönetimi'
              ]
            },
            {
              mediaOn: 'right' as const,
              title: 'Kesintisiz deneyim',
              desc: 'Sürekli destek ve takip ile ilişkinizi güçlendirin.',
              mediaSrc: '/how/how-4.jpg',
              bullets: [
                'Sürekli destek hizmeti',
                'Düzenli takip ve güncellemeler',
                'Kesintisiz kullanıcı deneyimi'
              ]
            }
          ].map((item, idx) => {
            const mediaFirst = item.mediaOn === 'left';
            return (
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="min-h-screen grid items-center gap-10 lg:gap-16 lg:grid-cols-2">
                {/* Media */}
                <motion.div 
                  initial={{ opacity: 0, x: mediaFirst ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`${mediaFirst ? 'order-1' : 'order-2'} lg:order-1`}>
                  <div className="relative w-full h-[240px] sm:h-[300px] lg:h-[340px] rounded-[28px] border border-gray-200 shadow-sm overflow-hidden">
                    <Image src={item.mediaSrc} alt={item.title} fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
                  </div>
                </motion.div>
                {/* Content */}
                <motion.div 
                  initial={{ opacity: 0, x: mediaFirst ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`${mediaFirst ? 'order-2' : 'order-1'} lg:order-2`}>
                  <h3 className="text-4xl lg:text-5xl font-semibold tracking-tight leading-tight text-gray-900">{item.title}</h3>
                  <p className="mt-5 text-xl text-gray-600">{item.desc}</p>
                  <ul className="mt-6 space-y-3">
                    {item.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-3 text-xl font-semibold text-gray-900">
                        <span className="mt-1 text-emerald-600">
                          <CheckCircle2 className="h-6 w-6" />
                        </span>
                        <span className="text-gray-900">{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Özellikler</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Güvenli, anonim ve bilimsel temelli analizlerle ilişkinizi güçlendirin.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Güvenli ve Anonim',
                description: 'Tüm verileriniz şifrelenir ve tamamen anonim kalır.'
              },
              {
                icon: Brain,
                title: 'AI Destekli Analiz',
                description: 'Yapay zeka ile gelişmiş ilişki analizi ve öneriler.'
              },
              {
                icon: Globe,
                title: 'Çok Dilli Destek',
                description: 'Türkçe, İngilizce, Almanca ve Fransızca dil desteği.'
              },
              {
                icon: Users,
                title: 'Çift Odaklı',
                description: 'Her iki partner için özel olarak tasarlanmış testler.'
              },
              {
                icon: Star,
                title: 'Bilimsel Temelli',
                description: 'Psikoloji ve sosyoloji araştırmalarına dayalı metodlar.'
              },
              {
                icon: ArrowRight,
                title: 'Sürekli Gelişim',
                description: 'Düzenli güncellemeler ve yeni özellikler.'
              }
            ].map((feature, index) => (
              <Card key={index} className="h-full bg-white border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-[var(--accent-pink)] rounded-lg">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                  </div>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Fiyatlandırma</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Size en uygun planı seçin ve ilişkinizi güçlendirmeye başlayın.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {PRICING.map((plan, index) => (
              <Card key={index} className={`h-full ${plan.featured ? 'ring-2 ring-[var(--accent-pink)]' : ''} bg-white border-gray-200 shadow-sm hover:shadow-md transition-shadow`}>
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-bold text-gray-900">{plan.name}</CardTitle>
                  <CardDescription className="text-gray-600">{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600">/ay</span>
                  </div>
                </CardHeader>
                <CardContent className="text-center">
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-gray-600">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className={`w-full ${plan.featured ? 'bg-[var(--accent-pink)] text-white' : 'bg-[var(--parliament)] text-white'} hover:brightness-95`}>
                    {plan.featured ? 'Öne Çıkan Plan' : 'Planı Seç'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Image src="/logo.svg" alt="EDEP" width={32} height={32} />
                <span className="text-2xl font-bold">EDEP</span>
              </div>
              <p className="text-gray-400">
                Evlilik Değerlendirme Platformu - İlişkinizi güçlendirin, geleceğinizi şekillendirin.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Ürün</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Özellikler</a></li>
                <li><a href="#" className="hover:text-white">Fiyatlandırma</a></li>
                <li><a href="#" className="hover:text-white">Testler</a></li>
                <li><a href="#" className="hover:text-white">Analizler</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Şirket</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Hakkımızda</a></li>
                <li><a href="#" className="hover:text-white">Kariyer</a></li>
                <li><a href="#" className="hover:text-white">İletişim</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Destek</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Yardım Merkezi</a></li>
                <li><a href="#" className="hover:text-white">SSS</a></li>
                <li><a href="#" className="hover:text-white">Güvenlik</a></li>
                <li><a href="#" className="hover:text-white">Gizlilik</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 EDEP. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
