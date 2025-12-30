import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Video, Play, Clock, Trash2, Plus, Loader2, RefreshCw, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function MyVideos() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [videoToDelete, setVideoToDelete] = useState(null);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const response = await axios.get(`${API}/videos`);
      setVideos(response.data);
    } catch (error) {
      console.error("Error fetching videos:", error);
      toast.error("Videolar yüklenirken hata oluştu");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!videoToDelete) return;

    try {
      await axios.delete(`${API}/videos/${videoToDelete}`);
      setVideos(videos.filter(v => v.id !== videoToDelete));
      toast.success("Video silindi");
    } catch (error) {
      console.error("Error deleting video:", error);
      toast.error("Video silinirken hata oluştu");
    } finally {
      setDeleteDialogOpen(false);
      setVideoToDelete(null);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Tamamlandı</Badge>;
      case "processing":
        return (
          <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 gap-1">
            <RefreshCw className="w-3 h-3 animate-spin" />
            İşleniyor
          </Badge>
        );
      case "failed":
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Hata</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  if (loading) {
    return (
      <div className="p-6 md:p-10 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10" data-testid="my-videos-page">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 font-manrope tracking-tight">
            Videolarım
          </h1>
          <p className="text-slate-600 mt-1">
            Oluşturduğunuz tüm emlak videoları burada
          </p>
        </div>
        <Link to="/create-video">
          <Button 
            className="bg-amber-500 hover:bg-amber-600 text-white shadow-lg shadow-amber-500/20 font-semibold gap-2"
            data-testid="create-new-video-btn"
          >
            <Plus className="w-5 h-5" />
            Yeni Video Oluştur
          </Button>
        </Link>
      </div>

      {/* Videos Grid */}
      {videos.length === 0 ? (
        <Card className="border-slate-100 border-dashed" data-testid="empty-videos">
          <CardContent className="py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-6">
              <Video className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Henüz video yok</h3>
            <p className="text-slate-500 mb-8 max-w-md mx-auto">
              İlk emlak videonuzu oluşturmak için hemen başlayın. Sadece birkaç adımda profesyonel videolar elde edin.
            </p>
            <Link to="/create-video">
              <Button className="bg-amber-500 hover:bg-amber-600 text-white gap-2 font-semibold">
                <Plus className="w-4 h-4" />
                Video Oluştur
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="videos-grid">
          {videos.map((video) => (
            <Card 
              key={video.id} 
              className="border-slate-100 overflow-hidden hover:shadow-lg transition-all duration-300 group"
              data-testid={`video-card-${video.id}`}
            >
              {/* Thumbnail */}
              <div className="aspect-video bg-slate-100 relative">
                {video.thumbnail_url && !video.thumbnail_url.startsWith("data:") ? (
                  <img
                    src={video.thumbnail_url}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                ) : video.thumbnail_url?.startsWith("data:") ? (
                  <img
                    src={video.thumbnail_url}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                    <Video className="w-16 h-16 text-slate-300" />
                  </div>
                )}
                
                {/* Play overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform">
                    <Play className="w-7 h-7 text-slate-900 ml-1" />
                  </div>
                </div>

                {/* Status Badge */}
                <div className="absolute top-3 left-3">
                  {getStatusBadge(video.status)}
                </div>

                {/* Menu */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button 
                        variant="secondary" 
                        size="icon" 
                        className="w-8 h-8 bg-white/90 hover:bg-white"
                        data-testid={`video-menu-${video.id}`}
                      >
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem 
                        className="text-red-600 focus:text-red-600"
                        onClick={() => {
                          setVideoToDelete(video.id);
                          setDeleteDialogOpen(true);
                        }}
                        data-testid={`delete-video-${video.id}`}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Sil
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              {/* Info */}
              <CardContent className="p-4">
                <h3 className="font-semibold text-slate-900 mb-2 line-clamp-1">{video.title}</h3>
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{formatDate(video.created_at)}</span>
                  </div>
                  {video.character_name && (
                    <span className="text-slate-600 font-medium">{video.character_name}</span>
                  )}
                </div>
                {video.rooms && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {video.rooms.slice(0, 3).map((room, index) => (
                      <span 
                        key={index}
                        className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full"
                      >
                        {room.room_type}
                      </span>
                    ))}
                    {video.rooms.length > 3 && (
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                        +{video.rooms.length - 3}
                      </span>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Videoyu Sil</AlertDialogTitle>
            <AlertDialogDescription>
              Bu videoyu silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="cancel-delete-btn">İptal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
              data-testid="confirm-delete-btn"
            >
              Sil
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
