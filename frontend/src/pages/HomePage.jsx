import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, Sparkles, ArrowRight, Check, Home, Video, 
  Users, Zap, Globe, Clock, ChevronRight, Star,
  Building, TrendingUp, Shield, Volume2, VolumeX, X,
  Upload, Type, ChevronDown, HelpCircle, MessageCircle, Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const PRICING = [
  {
    name: "Başlangıç",
    price: "499",
    period: "/ay",
    description: "Bireysel emlak danışmanları için",
    features: [
      "Ayda 10 video",
      "3 karakter seçeneği",
      "HD kalite",
      "Türkçe dil desteği",
      "E-posta desteği"
    ],
    popular: false
  },
  {
    name: "Profesyonel",
    price: "999",
    period: "/ay",
    description: "Büyüyen emlak ofisleri için",
    features: [
      "Ayda 50 video",
      "Tüm karakterler",
      "Full HD kalite",
      "5 dil desteği",
      "Öncelikli destek",
      "Özel watermark"
    ],
    popular: true
  },
  {
    name: "Kurumsal",
    price: "2499",
    period: "/ay",
    description: "Büyük emlak şirketleri için",
    features: [
      "Sınırsız video",
      "Özel karakter oluşturma",
      "4K kalite",
      "Tüm diller",
      "7/24 destek",
      "API erişimi",
      "Beyaz etiket"
    ],
    popular: false
  }
];

const STEPS = [
  {
    step: "01",
    title: "Fotoğraf Yükle",
    description: "Emlak fotoğraflarınızı sisteme yükleyin. Salon, mutfak, yatak odası - her alanı ayrı ayrı ekleyin."
  },
  {
    step: "02",
    title: "Senaryo Yaz",
    description: "Her oda için yapay zeka asistanının anlatacağı metni girin. Kısa ve etkileyici tutun."
  },
  {
    step: "03",
    title: "Karakter Seç",
    description: "Videonuzu sunacak yapay zeka karakterini seçin. Dil ve üslup tercihinizi belirleyin."
  },
  {
    step: "04",
    title: "Video Al",
    description: "Tek tıkla videonuzu oluşturun. Dakikalar içinde profesyonel tanıtım videonuz hazır."
  }
];

const FAQ_ITEMS = [
  {
    question: "Video oluşturmak ne kadar sürer?",
    answer: "Agent Emlak ile video oluşturma işlemi ortalama 5-10 dakika sürer. Fotoğraflarınızı yükleyip metninizi girdikten sonra yapay zeka asistanımız anında çalışmaya başlar. Geleneksel çekimlerin günler sürdüğü düşünüldüğünde bu büyük bir zaman tasarrufudur."
  },
  {
    question: "Hangi formatlarda fotoğraf yükleyebilirim?",
    answer: "JPG, PNG ve WEBP formatlarında fotoğraf yükleyebilirsiniz. En iyi sonuç için yüksek çözünürlüklü (en az 1080p), iyi aydınlatılmış ve net fotoğraflar kullanmanızı öneriyoruz. Yapay zekamız fotoğrafları otomatik olarak optimize eder."
  },
  {
    question: "Videoları sosyal medyada paylaşabilir miyim?",
    answer: "Evet, oluşturduğunuz tüm videolar tamamen size aittir ve istediğiniz platformda paylaşabilirsiniz. Instagram, TikTok, YouTube, Facebook ve web sitenizde kullanabilirsiniz. Profesyonel plan ile watermark'sız videolar alabilirsiniz."
  },
  {
    question: "Yapay zeka karakterleri gerçekçi görünüyor mu?",
    answer: "Kesinlikle! En son nesil yapay zeka teknolojisi kullanıyoruz. Karakterlerimiz gerçekçi yüz ifadeleri, doğal dudak hareketleri ve profesyonel ses tonuyla videolarınızı sunar. Müşterilerimizin %95'i karakterlerin gerçekçiliğinden memnun."
  },
  {
    question: "Ücret iadesi yapıyor musunuz?",
    answer: "Evet, 14 gün içinde memnun kalmazsanız tam iade garantisi sunuyoruz. Hiçbir soru sormadan paranızı iade ediyoruz. Amacımız sizin başarınız, bu yüzden risk almadan deneyebilirsiniz."
  }
];

const SHOWCASE_VIDEOS = [
  {
    id: 1,
    title: "Kadıköy'de Deniz Manzaralı Daire",
    location: "Kadıköy, İstanbul",
    videoUrl: "https://customer-assets.emergentagent.com/job_a6205360-e67f-4706-871d-fdf8728fd96f/artifacts/nh10f7f5_video%201.mp4"
  },
  {
    id: 2,
    title: "Beşiktaş'ta Modern Rezidans",
    location: "Beşiktaş, İstanbul",
    videoUrl: "https://customer-assets.emergentagent.com/job_a6205360-e67f-4706-871d-fdf8728fd96f/artifacts/nh10f7f5_video%201.mp4"
  },
  {
    id: 3,
    title: "Ataşehir'de Lüks Villa",
    location: "Ataşehir, İstanbul",
    videoUrl: "https://customer-assets.emergentagent.com/job_a6205360-e67f-4706-871d-fdf8728fd96f/artifacts/nh10f7f5_video%201.mp4"
  },
  {
    id: 4,
    title: "Bağdat Caddesi Rezidans",
    location: "Maltepe, İstanbul",
    videoUrl: "https://customer-assets.emergentagent.com/job_a6205360-e67f-4706-871d-fdf8728fd96f/artifacts/nh10f7f5_video%201.mp4"
  },
  {
    id: 5,
    title: "Çeşme'de Yazlık Villa",
    location: "Çeşme, İzmir",
    videoUrl: "https://customer-assets.emergentagent.com/job_a6205360-e67f-4706-871d-fdf8728fd96f/artifacts/nh10f7f5_video%201.mp4"
  }
];

export default function HomePage() {
  const [videoMuted, setVideoMuted] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [modalMuted, setModalMuted] = useState(true);
  const [openFaq, setOpenFaq] = useState(null);
  const videoRef = useRef(null);
  const modalVideoRef = useRef(null);
  const scrollRef = useRef(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Auto-scroll effect for showcase videos
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId;
    let scrollPosition = 0;
    const scrollSpeed = 0.5;

    const animate = () => {
      scrollPosition += scrollSpeed;
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0;
      }
      scrollContainer.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => {
      scrollPosition = scrollContainer.scrollLeft;
      animationId = requestAnimationFrame(animate);
    };

    scrollContainer.addEventListener('mouseenter', handleMouseEnter);
    scrollContainer.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
      scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const toggleSound = () => {
    setVideoMuted(!videoMuted);
    if (videoRef.current) {
      videoRef.current.muted = !videoMuted;
    }
  };

  const toggleModalSound = () => {
    setModalMuted(!modalMuted);
    if (modalVideoRef.current) {
      modalVideoRef.current.muted = !modalMuted;
    }
  };

  const openVideoModal = (video) => {
    setSelectedVideo(video);
    setModalMuted(true);
  };

  const closeVideoModal = () => {
    setSelectedVideo(null);
    setModalMuted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-slate-900 font-manrope">Agent Emlak</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#nasil-calisir" className="text-slate-600 hover:text-slate-900 transition-colors">Nasıl Çalışır</a>
              <a href="#fiyatlar" className="text-slate-600 hover:text-slate-900 transition-colors">Fiyatlar</a>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/dashboard">
                <Button variant="ghost" className="hidden sm:flex">Giriş Yap</Button>
              </Link>
              <Link to="/dashboard">
                <Button className="bg-gradient-to-r from-violet-600 to-blue-500 text-white rounded-full px-6">
                  Hemen Başla
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 rounded-full px-4 py-2 text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              Yapay Zeka Destekli Video Üretimi
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 font-manrope leading-tight mb-6"
            >
              Emlak Fotoğraflarınızı
              <br />
              <span className="bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent">
                Profesyonel Videolara
              </span>
              <br />
              Dönüştürün
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-8"
            >
              Yapay zeka asistanlarımız, emlak fotoğraflarınızı etkileyici tanıtım videolarına çevirir. 
              Satışlarınızı hızlandırın, fark yaratın.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/dashboard">
                <Button className="bg-gradient-to-r from-violet-600 to-blue-500 text-white rounded-full px-8 py-6 text-lg font-semibold shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 transition-all">
                  Ücretsiz Deneyin
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <a href="#nasil-calisir">
                <Button variant="outline" className="rounded-full px-8 py-6 text-lg">
                  Nasıl Çalışır?
                </Button>
              </a>
            </motion.div>
          </div>

          {/* Before/After Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="relative max-w-5xl mx-auto"
          >
            <div className="grid md:grid-cols-2 gap-6 items-center">
              {/* Before - Photo */}
              <div className="relative">
                <div className="absolute -top-3 left-4 bg-slate-900 text-white text-sm font-medium px-4 py-1 rounded-full z-10">
                  ÖNCE
                </div>
                <div className="aspect-video rounded-2xl overflow-hidden border-4 border-slate-200 shadow-xl bg-slate-100">
                  <img 
                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=450&fit=crop" 
                    alt="Emlak fotoğrafı"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                  <Home className="w-7 h-7 text-slate-400" />
                </div>
              </div>

              {/* Arrow */}
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="w-16 h-16 bg-gradient-to-r from-violet-600 to-blue-500 rounded-full flex items-center justify-center shadow-xl">
                  <ChevronRight className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* After - Video */}
              <div className="relative">
                <div className="absolute -top-3 left-4 bg-gradient-to-r from-violet-600 to-blue-500 text-white text-sm font-medium px-4 py-1 rounded-full z-10">
                  SONRA
                </div>
                <div 
                  className="aspect-video rounded-2xl overflow-hidden border-4 border-violet-500 shadow-xl bg-slate-900 cursor-pointer group relative"
                  onClick={toggleSound}
                >
                  <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted={videoMuted}
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src="https://customer-assets.emergentagent.com/job_a6205360-e67f-4706-871d-fdf8728fd96f/artifacts/nh10f7f5_video%201.mp4" type="video/mp4" />
                  </video>
                  
                  {/* Sound Toggle */}
                  <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center backdrop-blur-sm transition-all hover:bg-black/70">
                    {videoMuted ? (
                      <VolumeX className="w-5 h-5 text-white" />
                    ) : (
                      <Volume2 className="w-5 h-5 text-white" />
                    )}
                  </div>
                  
                  {/* Tap for sound hint */}
                  {videoMuted && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="bg-black/40 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 animate-pulse">
                        <VolumeX className="w-4 h-4 text-white" />
                        <span className="text-white text-sm font-medium">Ses için tıkla</span>
                      </div>
                    </div>
                  )}
                </div>
                <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-gradient-to-r from-violet-600 to-blue-500 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                  <Video className="w-7 h-7 text-white" />
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -z-10 top-0 right-0 w-72 h-72 bg-violet-200 rounded-full blur-3xl opacity-30" />
            <div className="absolute -z-10 bottom-0 left-0 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30" />
          </motion.div>
        </div>
      </section>

      {/* Logos/Trust Section */}
      <section className="py-12 border-y border-slate-100 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-slate-500 text-sm mb-6">Türkiye'nin önde gelen emlak firmalarının tercihi</p>
          <div className="flex items-center justify-center gap-12 opacity-50">
            <div className="text-2xl font-bold text-slate-400">REMAX</div>
            <div className="text-2xl font-bold text-slate-400">Century21</div>
            <div className="text-2xl font-bold text-slate-400">Coldwell</div>
            <div className="text-2xl font-bold text-slate-400 hidden sm:block">ERA</div>
            <div className="text-2xl font-bold text-slate-400 hidden md:block">Keller Williams</div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="nasil-calisir" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-violet-200 rounded-full blur-3xl opacity-30" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-30" />
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 rounded-full px-4 py-2 text-sm font-medium mb-4"
            >
              <Zap className="w-4 h-4" />
              Sadece 4 Adım
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold text-slate-900 font-manrope mb-4"
            >
              Nasıl Çalışır?
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-slate-600 max-w-2xl mx-auto"
            >
              Dakikalar içinde profesyonel emlak videoları oluşturun
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
            {STEPS.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative group"
              >
                {/* Connector line */}
                {index < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-[60%] w-[80%] h-0.5">
                    <div className="w-full h-full bg-gradient-to-r from-violet-300 to-blue-300 rounded-full" />
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-blue-400 rounded-full" />
                  </div>
                )}
                
                <div className="relative bg-white rounded-3xl p-6 shadow-lg border border-slate-100 hover:shadow-2xl hover:border-violet-200 transition-all duration-300 hover:-translate-y-2 group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-violet-50">
                  {/* Step number badge */}
                  <div className="absolute -top-4 left-6">
                    <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/30 group-hover:scale-110 transition-transform">
                      <span className="text-white font-bold text-sm">{item.step}</span>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="mt-6 mb-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      index === 0 ? 'bg-violet-100 text-violet-600' :
                      index === 1 ? 'bg-blue-100 text-blue-600' :
                      index === 2 ? 'bg-emerald-100 text-emerald-600' :
                      'bg-amber-100 text-amber-600'
                    }`}>
                      {index === 0 && <Upload className="w-7 h-7" />}
                      {index === 1 && <Type className="w-7 h-7" />}
                      {index === 2 && <Users className="w-7 h-7" />}
                      {index === 3 && <Video className="w-7 h-7" />}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2 font-manrope">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>

                  {/* Hover effect arrow */}
                  <div className="mt-4 flex items-center gap-2 text-violet-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-medium">Detaylı bilgi</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <Link to="/dashboard">
              <Button className="bg-gradient-to-r from-violet-600 to-blue-500 text-white rounded-full px-8 py-6 text-lg font-semibold shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 transition-all gap-2">
                <Sparkles className="w-5 h-5" />
                Hemen Deneyin
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Video Showcase Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto mb-12">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-manrope mb-4">
              Agent Emlak ile Oluşturulmuş Videolar
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Müşterilerimizin oluşturduğu profesyonel emlak tanıtım videolarını keşfedin
            </p>
          </div>
        </div>

        {/* Scrolling Videos */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {/* Duplicate videos for infinite scroll effect */}
          {[...SHOWCASE_VIDEOS, ...SHOWCASE_VIDEOS].map((video, index) => (
            <div
              key={`${video.id}-${index}`}
              className="flex-shrink-0 cursor-pointer group"
              onClick={() => openVideoModal(video)}
            >
              {/* Mobile Phone Mockup */}
              <div className="relative w-[200px] md:w-[240px]">
                <div className="relative bg-slate-900 rounded-[2rem] p-2 shadow-2xl">
                  {/* Phone Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-slate-900 rounded-b-xl z-20" />
                  
                  {/* Phone Screen */}
                  <div className="relative w-full rounded-[1.5rem] overflow-hidden bg-white" style={{ aspectRatio: '9/16' }}>
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    >
                      <source src={video.videoUrl} type="video/mp4" />
                    </video>
                    
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform">
                        <Play className="w-6 h-6 text-violet-600 ml-1" />
                      </div>
                    </div>

                    {/* Video Info */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <p className="text-white text-sm font-medium line-clamp-1">{video.title}</p>
                      <p className="text-white/70 text-xs">{video.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Registration Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-950 via-violet-900 to-indigo-900 overflow-hidden relative">
        {/* Background decorations */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-white"
            >
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 rounded-full px-4 py-2 text-sm font-medium mb-6 border border-emerald-500/30">
                <Check className="w-4 h-4" />
                Ücretsiz Deneme İmkanı
              </div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-manrope mb-6 leading-tight">
                Video çekmek ile<br />
                kim uğraşacak? <span className="text-4xl">🤔</span>
              </h2>
              
              <p className="text-lg text-white/70 mb-8 leading-relaxed">
                Siz sadece satışa odaklanın. Fotoğraflarınızı yükleyin, yapay zekamız size ödüllü bir prodüksiyon kalitesinde videonuzu hazırlasın.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/90">Kredi kartı gerekmez</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/90">İlk deneyen siz olun</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/90">1 Revize hakkı hediye</span>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Phone Mockup with Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex justify-center lg:justify-end"
            >
              {/* Phone Mockup */}
              <div className="relative">
                <div className="bg-white rounded-[2.5rem] p-2 shadow-2xl shadow-black/30 max-w-sm">
                  {/* Phone Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-white rounded-b-2xl z-10" />
                  
                  {/* Form Container */}
                  <div className="bg-white rounded-[2rem] px-6 py-8 pt-10">
                    <h3 className="text-2xl font-bold text-slate-900 text-center mb-6 font-manrope">
                      Hemen Başlayın
                    </h3>

                    <form className="space-y-4">
                      {/* Name Fields */}
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">Ad</label>
                          <div className="relative">
                            <input 
                              type="text" 
                              placeholder="Adınız"
                              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all text-sm"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">Soyad</label>
                          <div className="relative">
                            <input 
                              type="text" 
                              placeholder="Soyadınız"
                              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all text-sm"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">E-Posta</label>
                        <div className="relative">
                          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <input 
                            type="email" 
                            placeholder="ornek@sirket.com"
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all text-sm"
                          />
                        </div>
                      </div>

                      {/* Password */}
                      <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">Şifre</label>
                        <div className="relative">
                          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                          </div>
                          <input 
                            type="password" 
                            placeholder="En az 6 karakter"
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all text-sm"
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">Telefon Numarası</label>
                        <div className="relative">
                          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            <span className="text-slate-600 text-sm font-medium">+90</span>
                            <span className="text-slate-300">|</span>
                          </div>
                          <input 
                            type="tel" 
                            placeholder="5XX XXX XX XX"
                            className="w-full pl-24 pr-4 py-3 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all text-sm"
                          />
                        </div>
                      </div>

                      {/* Company */}
                      <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">Emlak Firması</label>
                        <div className="relative">
                          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                          </div>
                          <input 
                            type="text" 
                            placeholder="Firma Adı"
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all text-sm"
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <Button className="w-full bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-700 hover:to-violet-800 text-white rounded-xl py-6 text-base font-semibold shadow-lg shadow-violet-500/30 hover:shadow-violet-500/40 transition-all mt-2">
                        Hadi şu evi satalım
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>

                      {/* Terms */}
                      <p className="text-xs text-slate-400 text-center leading-relaxed">
                        Devam ederek AgentEmlak Kullanım Koşulları ve Gizlilik Politikasını kabul etmiş olursunuz.
                      </p>
                    </form>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Comparison Section - Agent Emlak vs Real Life */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-100 to-blue-100 text-violet-700 rounded-full px-4 py-2 text-sm font-medium mb-4"
            >
              <TrendingUp className="w-4 h-4" />
              Neden Değişmelisiniz?
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold text-slate-900 font-manrope mb-4"
            >
              Agent Emlak vs Gerçek Hayat Çekimleri
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-slate-600 max-w-2xl mx-auto"
            >
              Geleneksel video çekimleri ile yapay zeka çözümümüzü karşılaştırın
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Agent Emlak - Left Side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -top-4 left-6 z-10">
                <div className="bg-gradient-to-r from-violet-600 to-blue-500 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg shadow-violet-500/30 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Agent Emlak
                </div>
              </div>
              <div className="bg-gradient-to-br from-violet-50 to-blue-50 rounded-3xl p-8 pt-12 border-2 border-violet-200 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="space-y-5">
                  {/* Hız */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Dakikalar İçinde</h4>
                      <p className="text-slate-600 text-sm">Videonuz sadece 5-10 dakikada hazır</p>
                    </div>
                  </div>

                  {/* Fiyat */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <span className="text-white font-bold text-lg">₺</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Uygun Maliyet</h4>
                      <p className="text-slate-600 text-sm">Video başına sadece ₺50-100</p>
                    </div>
                  </div>

                  {/* Karakter Seçimi */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Sınırsız Karakter</h4>
                      <p className="text-slate-600 text-sm">Onlarca profesyonel karakter, istediğiniz zaman değiştirin</p>
                    </div>
                  </div>

                  {/* Senaryo */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Type className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Anında Düzenleme</h4>
                      <p className="text-slate-600 text-sm">Metni yazın, anında video oluşturun</p>
                    </div>
                  </div>

                  {/* Tekrar */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Sınırsız Revizyon</h4>
                      <p className="text-slate-600 text-sm">Beğenmezseniz saniyeler içinde yeniden oluşturun</p>
                    </div>
                  </div>

                  {/* Lokasyon */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Globe className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Her Yerden Erişim</h4>
                      <p className="text-slate-600 text-sm">Çekim ekibi yok, sadece fotoğraf yükleyin</p>
                    </div>
                  </div>
                </div>

                {/* Bottom Summary */}
                <div className="mt-8 pt-6 border-t border-violet-200">
                  <div className="flex items-center justify-center gap-2 text-violet-700 font-semibold">
                    <Star className="w-5 h-5 fill-violet-500 text-violet-500" />
                    <span>%90 Zaman ve Maliyet Tasarrufu</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Real Life - Right Side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -top-4 left-6 z-10">
                <div className="bg-slate-700 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg flex items-center gap-2">
                  <Video className="w-4 h-4" />
                  Gerçek Hayat Çekimi
                </div>
              </div>
              <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-3xl p-8 pt-12 border-2 border-slate-300 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="space-y-5">
                  {/* Zaman */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center shadow-lg shadow-red-500/30 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Günler / Haftalar</h4>
                      <p className="text-slate-500 text-sm">Çekim planlama, uygulama ve düzenleme</p>
                    </div>
                  </div>

                  {/* Maliyet */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center shadow-lg shadow-red-500/30 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <span className="text-white font-bold text-lg">₺</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Yüksek Maliyet</h4>
                      <p className="text-slate-500 text-sm">Video başına ₺5.000 - ₺20.000+</p>
                    </div>
                  </div>

                  {/* Model Seçimi */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center shadow-lg shadow-red-500/30 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Model Bulma Zorluğu</h4>
                      <p className="text-slate-500 text-sm">Casting, randevu koordinasyonu, ekstra ücret</p>
                    </div>
                  </div>

                  {/* Senaryo */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center shadow-lg shadow-red-500/30 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Type className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Senaryo Yazımı</h4>
                      <p className="text-slate-500 text-sm">Profesyonel scriptwriter gerekli, provalar</p>
                    </div>
                  </div>

                  {/* Revizyon */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center shadow-lg shadow-red-500/30 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Pahalı Revizyonlar</h4>
                      <p className="text-slate-500 text-sm">Her değişiklik için yeniden çekim ve ödeme</p>
                    </div>
                  </div>

                  {/* Ekipman */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center shadow-lg shadow-red-500/30 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Building className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Çekim Ekibi Gerekli</h4>
                      <p className="text-slate-500 text-sm">Kameraman, ışıkçı, ses teknisyeni...</p>
                    </div>
                  </div>
                </div>

                {/* Bottom Summary */}
                <div className="mt-8 pt-6 border-t border-slate-300">
                  <div className="flex items-center justify-center gap-2 text-slate-500 font-semibold">
                    <X className="w-5 h-5 text-red-500" />
                    <span>Karmaşık ve Maliyetli Süreç</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <p className="text-slate-600 mb-6 text-lg">
              Artık <span className="font-semibold text-slate-900">binlerce lira</span> harcamanıza gerek yok!
            </p>
            <Link to="/dashboard">
              <Button className="bg-gradient-to-r from-violet-600 to-blue-500 text-white rounded-full px-8 py-6 text-lg font-semibold shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 transition-all gap-2">
                <Sparkles className="w-5 h-5" />
                Agent Emlak'ı Deneyin
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section id="fiyatlar" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-manrope mb-4">
              Size Uygun Planı Seçin
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Her ölçekte emlak işletmesi için uygun fiyat seçenekleri
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {PRICING.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-blue-500 text-white text-sm font-medium px-4 py-1 rounded-full">
                    En Popüler
                  </div>
                )}
                <Card className={`h-full ${plan.popular ? 'border-violet-500 shadow-xl shadow-violet-500/10' : 'border-slate-200'}`}>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">{plan.name}</h3>
                    <p className="text-slate-500 text-sm mb-4">{plan.description}</p>
                    <div className="flex items-baseline gap-1 mb-6">
                      <span className="text-4xl font-bold text-slate-900">₺{plan.price}</span>
                      <span className="text-slate-500">{plan.period}</span>
                    </div>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-slate-600">
                          <Check className="w-5 h-5 text-violet-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link to="/dashboard">
                      <Button 
                        className={`w-full rounded-full ${
                          plan.popular 
                            ? 'bg-gradient-to-r from-violet-600 to-blue-500 text-white' 
                            : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                        }`}
                      >
                        Hemen Başla
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-blue-500" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVHJhbnNmb3JtPSJyb3RhdGUoNDUpIj48cGF0aCBkPSJNLTEwIDMwaDYwdi0xaC02MHoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjYSkiLz48L3N2Zz4=')] opacity-50" />
            <div className="relative z-10 p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white font-manrope mb-4">
                Emlak Satışlarınızı Hızlandırın
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                Bugün Agent Emlak'a katılın ve yapay zeka destekli video içeriklerle rakiplerinizin önüne geçin.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/dashboard">
                  <Button className="bg-white text-violet-600 hover:bg-white/90 rounded-full px-8 py-6 text-lg font-semibold">
                    Hemen Kayıt Ol
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
              <p className="text-white/60 text-sm mt-6">
                <Shield className="w-4 h-4 inline mr-1" />
                Kredi kartı gerektirmez • İstediğiniz zaman iptal edin
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 rounded-full px-4 py-2 text-sm font-medium mb-4"
            >
              <HelpCircle className="w-4 h-4" />
              Sıkça Sorulan Sorular
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold text-slate-900 font-manrope mb-4"
            >
              Merak Edilenler
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-slate-600"
            >
              En çok sorulan sorulara cevaplar
            </motion.p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div 
                  className={`bg-white rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
                    openFaq === index 
                      ? 'border-violet-300 shadow-lg shadow-violet-500/10' 
                      : 'border-slate-200 hover:border-violet-200 hover:shadow-md'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left"
                  >
                    <span className="font-semibold text-slate-900 pr-4">{item.question}</span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      openFaq === index 
                        ? 'bg-violet-600 rotate-180' 
                        : 'bg-slate-100'
                    }`}>
                      <ChevronDown className={`w-5 h-5 transition-colors ${
                        openFaq === index ? 'text-white' : 'text-slate-600'
                      }`} />
                    </div>
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5">
                          <div className="pt-2 border-t border-slate-100">
                            <p className="text-slate-600 leading-relaxed pt-4">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Contact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-500 to-green-600">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-manrope mb-4">
              Hala Aklında Soru İşaretleri mi Var?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
              WhatsApp'tan bize ulaş, gerekirse seni arayabiliriz. Tüm sorularını yanıtlamaktan mutluluk duyarız!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="https://wa.me/905551234567?text=Merhaba,%20Agent%20Emlak%20hakkında%20bilgi%20almak%20istiyorum." 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button className="bg-white text-emerald-600 hover:bg-white/90 rounded-full px-8 py-6 text-lg font-semibold shadow-xl shadow-green-900/20 hover:shadow-green-900/30 transition-all flex items-center gap-3">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp'tan Yaz
                </Button>
              </a>
              <a href="tel:+905551234567">
                <Button variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg font-semibold flex items-center gap-3">
                  <Phone className="w-5 h-5" />
                  Bizi Ara
                </Button>
              </a>
            </div>
            <p className="text-white/70 text-sm mt-6 flex items-center justify-center gap-2">
              <Shield className="w-4 h-4" />
              Bilgileriniz gizli tutulur • 7/24 destek
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-slate-900 font-manrope">Agent Emlak</span>
            </div>
            <div className="flex items-center gap-6 text-slate-500 text-sm">
              <a href="#" className="hover:text-slate-900 transition-colors">Gizlilik</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Kullanım Şartları</a>
              <a href="#" className="hover:text-slate-900 transition-colors">İletişim</a>
            </div>
            <p className="text-slate-500 text-sm">
              © 2025 Agent Emlak. Tüm hakları saklıdır.
            </p>
          </div>
        </div>
      </footer>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={closeVideoModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-sm w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeVideoModal}
                className="absolute -top-12 right-0 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              {/* Mobile Phone Mockup - Large */}
              <div className="relative bg-slate-900 rounded-[3rem] p-3 shadow-2xl">
                {/* Phone Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-slate-900 rounded-b-2xl z-20" />
                
                {/* Phone Screen */}
                <div 
                  className="relative w-full rounded-[2.2rem] overflow-hidden bg-white cursor-pointer" 
                  style={{ aspectRatio: '9/16' }}
                  onClick={toggleModalSound}
                >
                  <video
                    ref={modalVideoRef}
                    autoPlay
                    loop
                    muted={modalMuted}
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src={selectedVideo.videoUrl} type="video/mp4" />
                  </video>
                  
                  {/* Sound Toggle */}
                  <div className="absolute bottom-20 right-4 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center backdrop-blur-sm">
                    {modalMuted ? (
                      <VolumeX className="w-5 h-5 text-white" />
                    ) : (
                      <Volume2 className="w-5 h-5 text-white" />
                    )}
                  </div>

                  {/* Tap for sound hint */}
                  {modalMuted && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="bg-black/40 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 animate-pulse">
                        <VolumeX className="w-4 h-4 text-white" />
                        <span className="text-white text-sm font-medium">Ses için tıkla</span>
                      </div>
                    </div>
                  )}

                  {/* Video Info */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <p className="text-white text-lg font-semibold">{selectedVideo.title}</p>
                    <p className="text-white/70 text-sm">{selectedVideo.location}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
