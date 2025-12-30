import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Video, Building, Eye, Coins, ArrowRight, Sparkles, Play, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const statsConfig = [
  { key: "total_videos", label: "Toplam Video", icon: Video, gradient: "from-violet-500 to-violet-600" },
  { key: "active_listings", label: "Aktif İlan", icon: Building, gradient: "from-blue-500 to-blue-600" },
  { key: "total_views", label: "Görüntülenme", icon: Eye, gradient: "from-emerald-500 to-emerald-600" },
  { key: "credits", label: "Kredi", icon: Coins, gradient: "from-amber-500 to-amber-600" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Dashboard() {
  const [stats, setStats] = useState({ total_videos: 0, active_listings: 0, total_views: 0, credits: 0 });
  const [recentVideos, setRecentVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, videosRes] = await Promise.all([
        axios.get(`${API}/stats`),
        axios.get(`${API}/videos`)
      ]);
      setStats(statsRes.data);
      setRecentVideos(videosRes.data.slice(0, 6));
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Tamamlandı</Badge>;
      case "processing":
        return <Badge className="bg-violet-100 text-violet-700 hover:bg-violet-100">İşleniyor</Badge>;
      case "failed":
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Hata</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <div className="p-4 md:p-8 lg:p-12" data-testid="dashboard-page">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mb-8 md:mb-12 p-6 md:p-8 lg:p-12 rounded-2xl md:rounded-3xl overflow-hidden bg-gradient-to-br from-violet-600 via-violet-500 to-blue-500"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVHJhbnNmb3JtPSJyb3RhdGUoNDUpIj48cGF0aCBkPSJNLTEwIDMwaDYwdi0xaC02MHoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjYSkiLz48L3N2Zz4=')] opacity-50" />
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white font-manrope tracking-tight mb-2 md:mb-3">
                Profesyonel Video Sihirbazı
              </h1>
              <p className="text-white/80 text-base md:text-lg max-w-xl">
                Sadece 3 basit adımda emlak portföyünüz için etkileyici bir tanıtım videosu oluşturun.
              </p>
            </div>
            <Link to="/create-video">
              <Button 
                className="w-full md:w-auto bg-white text-violet-600 hover:bg-white/90 shadow-xl shadow-black/10 font-semibold gap-2 px-6 md:px-8 py-5 md:py-6 text-base md:text-lg rounded-full"
                data-testid="create-video-btn"
              >
                <Sparkles className="w-5 h-5" />
                Sihirbazı Başlat
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-8 md:mb-12"
      >
        {statsConfig.map((stat) => (
          <motion.div key={stat.key} variants={item}>
            <Card className="border-slate-100 hover:shadow-xl hover:shadow-violet-500/5 transition-all duration-300 hover:-translate-y-1" data-testid={`stat-${stat.key}`}>
              <CardContent className="p-4 md:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs md:text-sm text-slate-500 font-medium">{stat.label}</p>
                    <p className="text-xl md:text-3xl font-bold text-slate-900 mt-1 font-manrope">
                      {loading ? "..." : stats[stat.key]?.toLocaleString("tr-TR")}
                    </p>
                  </div>
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                    <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* How it works */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8 md:mb-12"
      >
        <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-manrope mb-4 md:mb-6">Nasıl Çalışır?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {[
            { step: 1, title: "Oda & İçerik", desc: "Oda türünü seçin, fotoğrafını yükleyin ve asistanın ne anlatacağını kısaca yazın.", icon: "🏠", color: "violet" },
            { step: 2, title: "Karakter Seçimi", desc: "Sunumu yapacak yapay zeka karakterini ve ses tonunu belirleyin.", icon: "👤", color: "blue" },
            { step: 3, title: "Video Üret", desc: "Seçimlerinizi onaylayın ve arkanıza yaslanın. Videonuz saniyeler içinde hazır.", icon: "🎬", color: "emerald" },
          ].map((item) => (
            <Card 
              key={item.step} 
              className="border-slate-100 bg-white/70 backdrop-blur-sm hover:shadow-xl hover:shadow-violet-500/5 transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
            >
              <CardContent className="p-6 md:p-8">
                <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-${item.color}-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <span className="text-xl md:text-2xl">{item.icon}</span>
                </div>
                <h3 className="text-base md:text-lg font-semibold text-slate-900 mb-2 font-manrope">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Recent Videos */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-manrope">Son Videolar</h2>
          <Link to="/my-videos" className="text-violet-600 hover:text-violet-700 flex items-center gap-1 text-sm font-medium">
            Tümünü Gör <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {recentVideos.length === 0 ? (
          <Card className="border-slate-100 border-dashed bg-slate-50/50" data-testid="empty-videos">
            <CardContent className="py-12 md:py-16 text-center">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-violet-100 to-blue-100 flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Video className="w-8 h-8 md:w-10 md:h-10 text-violet-500" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-2 font-manrope">Henüz video yok</h3>
              <p className="text-slate-500 mb-6 text-sm md:text-base">İlk videonuzu oluşturmak için hemen başlayın.</p>
              <Link to="/create-video">
                <Button className="bg-gradient-to-r from-violet-600 to-blue-500 text-white gap-2 rounded-full px-6 md:px-8 shadow-lg shadow-violet-500/25">
                  <Sparkles className="w-4 h-4" />
                  Video Oluştur
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6" data-testid="recent-videos-grid">
            {recentVideos.map((video) => (
              <Card key={video.id} className="border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group" data-testid={`video-card-${video.id}`}>
                <div className="aspect-video bg-slate-100 relative">
                  {video.thumbnail_url ? (
                    <img
                      src={video.thumbnail_url}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                      <Video className="w-12 h-12 text-slate-300" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform">
                      <Play className="w-6 h-6 text-violet-600 ml-1" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-slate-900 line-clamp-1">{video.title}</h3>
                    {getStatusBadge(video.status)}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Clock className="w-4 h-4" />
                    <span>{formatDate(video.created_at)}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
