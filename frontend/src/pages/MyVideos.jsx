import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Video, Play, Clock, Trash2, Plus, Loader2, RefreshCw, MoreVertical, Sparkles } from "lucide-react";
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
import { motion } from "framer-motion";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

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
          <Badge className="bg-violet-100 text-violet-700 hover:bg-violet-100 gap-1">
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
      year: "numeric"
    });
  };

  if (loading) {
    return (
      <div className="p-8 md:p-12 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-violet-500" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 lg:p-12" data-testid="my-videos-page">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 md:mb-10"
      >
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 font-manrope tracking-tight">
            Videolarım
          </h1>
          <p className="text-slate-500 mt-1 text-sm md:text-base">
            Oluşturduğunuz tüm emlak videoları burada
          </p>
        </div>
        <Link to="/create-video">
          <Button 
            className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-blue-500 text-white shadow-lg shadow-violet-500/25 font-semibold gap-2 rounded-full px-6 md:px-8"
            data-testid="create-new-video-btn"
          >
            <Plus className="w-5 h-5" />
            Yeni Video Oluştur
          </Button>
        </Link>
      </motion.div>

      {/* Videos Grid */}
      {videos.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-slate-100 border-dashed bg-slate-50/50" data-testid="empty-videos">
            <CardContent className="py-12 md:py-20 text-center px-4">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-gradient-to-br from-violet-100 to-blue-100 flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Video className="w-10 h-10 md:w-12 md:h-12 text-violet-500" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 md:mb-3 font-manrope">Henüz video yok</h3>
              <p className="text-slate-500 mb-6 md:mb-8 max-w-md mx-auto text-sm md:text-base">
                İlk emlak videonuzu oluşturmak için hemen başlayın.
              </p>
              <Link to="/create-video">
                <Button className="bg-gradient-to-r from-violet-600 to-blue-500 text-white gap-2 font-semibold rounded-full px-6 md:px-8 shadow-lg shadow-violet-500/25">
                  <Sparkles className="w-4 h-4" />
                  Video Oluştur
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6" 
          data-testid="videos-grid"
        >
          {videos.map((video) => (
            <motion.div key={video.id} variants={item}>
              <Card 
                className="border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-violet-500/10 transition-all duration-300 hover:-translate-y-1 group"
                data-testid={`video-card-${video.id}`}
              >
                {/* Thumbnail */}
                <div className="aspect-video bg-slate-100 relative">
                  {video.thumbnail_url ? (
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <motion.div 
                      className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center"
                      initial={{ scale: 0.8 }}
                      whileHover={{ scale: 1 }}
                    >
                      <Play className="w-7 h-7 text-violet-600 ml-1" />
                    </motion.div>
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
                          className="w-8 h-8 bg-white/90 hover:bg-white rounded-full"
                          data-testid={`video-menu-${video.id}`}
                        >
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="rounded-xl">
                        <DropdownMenuItem 
                          className="text-red-600 focus:text-red-600 rounded-lg"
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
                <CardContent className="p-5">
                  <h3 className="font-semibold text-slate-900 mb-2 line-clamp-1 text-lg">{video.title}</h3>
                  <div className="flex items-center justify-between text-sm text-slate-500">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{formatDate(video.created_at)}</span>
                    </div>
                    {video.character_name && (
                      <span className="text-violet-600 font-medium">{video.character_name}</span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-manrope">Videoyu Sil</AlertDialogTitle>
            <AlertDialogDescription>
              Bu videoyu silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-full" data-testid="cancel-delete-btn">İptal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 rounded-full"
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
