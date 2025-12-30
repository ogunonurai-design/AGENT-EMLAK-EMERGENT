import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Video, Building, Eye, Coins, Plus, Play, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const statsConfig = [
  { key: "total_videos", label: "Toplam Video", icon: Video, color: "text-slate-900" },
  { key: "active_listings", label: "Aktif İlan", icon: Building, color: "text-blue-600" },
  { key: "total_views", label: "Görüntülenme", icon: Eye, color: "text-emerald-600" },
  { key: "credits", label: "Kredi", icon: Coins, color: "text-amber-600" },
];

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
        return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">İşleniyor</Badge>;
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
    <div className="p-6 md:p-10" data-testid="dashboard-page">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 font-manrope tracking-tight">
            Hoş Geldiniz
          </h1>
          <p className="text-slate-600 mt-1">
            Emlak videolarınızı kolayca oluşturun ve yönetin.
          </p>
        </div>
        <Link to="/create-video">
          <Button 
            className="bg-amber-500 hover:bg-amber-600 text-white shadow-lg shadow-amber-500/20 font-semibold gap-2"
            data-testid="create-video-btn"
          >
            <Plus className="w-5 h-5" />
            Yeni Video Oluştur
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {statsConfig.map((stat) => (
          <Card key={stat.key} className="border-slate-100 hover:shadow-md transition-shadow duration-300" data-testid={`stat-${stat.key}`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-slate-900 mt-1">
                    {loading ? "..." : stats[stat.key]?.toLocaleString("tr-TR")}
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Start Guide */}
      <Card className="border-slate-100 mb-10" data-testid="quick-start-card">
        <CardHeader>
          <CardTitle className="text-xl font-manrope">Nasıl Çalışır?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Oda Seç", desc: "Salon, mutfak, yatak odası gibi alanları belirleyin" },
              { step: 2, title: "Fotoğraf Yükle", desc: "Her oda için en iyi fotoğraflarınızı yükleyin" },
              { step: 3, title: "İçerik Gir", desc: "Asistanın söyleyeceği metni ve stilini belirleyin" },
              { step: 4, title: "Video Üret", desc: "Karakteri seçin ve videonuzu oluşturun" },
            ].map((item, index) => (
              <div key={item.step} className="flex flex-col items-center text-center p-4">
                <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-lg mb-3">
                  {item.step}
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
                {index < 3 && (
                  <ArrowRight className="w-5 h-5 text-slate-300 mt-4 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Videos */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900 font-manrope">Son Videolar</h2>
        <Link to="/my-videos" className="text-slate-600 hover:text-slate-900 flex items-center gap-1 text-sm font-medium">
          Tümünü Gör <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {recentVideos.length === 0 ? (
        <Card className="border-slate-100 border-dashed" data-testid="empty-videos">
          <CardContent className="py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
              <Video className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Henüz video yok</h3>
            <p className="text-slate-500 mb-6">İlk videonuzu oluşturmak için hemen başlayın.</p>
            <Link to="/create-video">
              <Button className="bg-amber-500 hover:bg-amber-600 text-white gap-2">
                <Plus className="w-4 h-4" />
                Video Oluştur
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="recent-videos-grid">
          {recentVideos.map((video) => (
            <Card key={video.id} className="border-slate-100 overflow-hidden hover:shadow-lg transition-all duration-300" data-testid={`video-card-${video.id}`}>
              <div className="aspect-video bg-slate-100 relative">
                {video.thumbnail_url ? (
                  <img
                    src={video.thumbnail_url}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Video className="w-12 h-12 text-slate-300" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center">
                    <Play className="w-6 h-6 text-slate-900 ml-1" />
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
                  {video.character_name && (
                    <>
                      <span className="text-slate-300">•</span>
                      <span>{video.character_name}</span>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
