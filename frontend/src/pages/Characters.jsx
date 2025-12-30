import { useEffect, useState, useRef } from "react";
import { Plus, Trash2, Loader2, Pencil, Upload, User, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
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

const LANGUAGES = [
  { id: "tr", name: "Türkçe" },
  { id: "en", name: "İngilizce" },
  { id: "de", name: "Almanca" },
  { id: "fr", name: "Fransızca" },
  { id: "ar", name: "Arapça" },
  { id: "ru", name: "Rusça" },
];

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

export default function Characters() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [editingCharacter, setEditingCharacter] = useState(null);
  const [characterToDelete, setCharacterToDelete] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    language: "Türkçe",
    bio: "",
    image_url: ""
  });
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    try {
      const response = await axios.get(`${API}/characters`);
      setCharacters(response.data);
    } catch (error) {
      console.error("Error fetching characters:", error);
      toast.error("Karakterler yüklenirken hata oluştu");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (character = null) => {
    if (character) {
      setEditingCharacter(character);
      setFormData({
        name: character.name,
        language: character.language,
        bio: character.bio,
        image_url: character.image_url
      });
      setImagePreview(character.image_url);
    } else {
      setEditingCharacter(null);
      setFormData({ name: "", language: "Türkçe", bio: "", image_url: "" });
      setImagePreview(null);
    }
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingCharacter(null);
    setFormData({ name: "", language: "Türkçe", bio: "", image_url: "" });
    setImagePreview(null);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target.result;
        setImagePreview(imageData);
        setFormData(prev => ({ ...prev, image_url: imageData }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.language || !formData.bio || !formData.image_url) {
      toast.error("Lütfen tüm alanları doldurun");
      return;
    }

    setSubmitting(true);
    try {
      if (editingCharacter) {
        await axios.put(`${API}/characters/${editingCharacter.id}`, formData);
        toast.success("Karakter güncellendi");
      } else {
        await axios.post(`${API}/characters`, formData);
        toast.success("Karakter eklendi");
      }
      handleCloseDialog();
      fetchCharacters();
    } catch (error) {
      console.error("Error saving character:", error);
      toast.error("Karakter kaydedilirken hata oluştu");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!characterToDelete) return;

    try {
      await axios.delete(`${API}/characters/${characterToDelete}`);
      setCharacters(characters.filter(c => c.id !== characterToDelete));
      toast.success("Karakter silindi");
    } catch (error) {
      console.error("Error deleting character:", error);
      toast.error("Karakter silinirken hata oluştu");
    } finally {
      setDeleteDialogOpen(false);
      setCharacterToDelete(null);
    }
  };

  if (loading) {
    return (
      <div className="p-4 md:p-8 lg:p-12 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-violet-500" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 lg:p-12" data-testid="characters-page">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 md:mb-10"
      >
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 font-manrope tracking-tight">
            Karakterler
          </h1>
          <p className="text-slate-500 mt-1 text-sm md:text-base">
            Video sunucusu karakterlerinizi yönetin
          </p>
        </div>
        <Button 
          onClick={() => handleOpenDialog()}
          className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-blue-500 text-white shadow-lg shadow-violet-500/25 font-semibold gap-2 rounded-full px-6 md:px-8"
          data-testid="add-character-btn"
        >
          <Plus className="w-5 h-5" />
          Yeni Karakter Ekle
        </Button>
      </motion.div>

      {/* Characters Grid */}
      {characters.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-slate-100 border-dashed bg-slate-50/50" data-testid="empty-characters">
            <CardContent className="py-12 md:py-20 text-center px-4">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-gradient-to-br from-violet-100 to-blue-100 flex items-center justify-center mx-auto mb-4 md:mb-6">
                <User className="w-10 h-10 md:w-12 md:h-12 text-violet-500" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 md:mb-3 font-manrope">Henüz karakter yok</h3>
              <p className="text-slate-500 mb-6 md:mb-8 max-w-md mx-auto text-sm md:text-base">
                Video sunucusu olarak kullanılacak ilk karakterinizi ekleyin.
              </p>
              <Button 
                onClick={() => handleOpenDialog()}
                className="bg-gradient-to-r from-violet-600 to-blue-500 text-white gap-2 font-semibold rounded-full px-6 md:px-8 shadow-lg shadow-violet-500/25"
              >
                <Plus className="w-4 h-4" />
                Karakter Ekle
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6" 
          data-testid="characters-grid"
        >
          {characters.map((character) => (
            <motion.div key={character.id} variants={item}>
              <Card 
                className="border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-violet-500/10 transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                data-testid={`character-card-${character.id}`}
                onClick={() => {
                  setSelectedCharacter(character);
                  setDetailDialogOpen(true);
                }}
              >
                <div className="aspect-[3/4] bg-slate-100 relative">
                  <img
                    src={character.image_url}
                    alt={character.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Actions overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4 gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="rounded-full bg-white/90 hover:bg-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenDialog(character);
                      }}
                      data-testid={`edit-character-${character.id}`}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="rounded-full bg-white/90 hover:bg-red-50 hover:text-red-600"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCharacterToDelete(character.id);
                        setDeleteDialogOpen(true);
                      }}
                      data-testid={`delete-character-${character.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <h3 className="font-semibold text-slate-900 text-sm md:text-base">{character.name}</h3>
                  <div className="flex items-center gap-1 text-violet-600 text-xs md:text-sm mt-1">
                    <Globe className="w-3 h-3" />
                    <span>{character.language}</span>
                  </div>
                  <p className="text-slate-500 text-xs mt-2 line-clamp-2">{character.bio}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Character Detail Dialog */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="sm:max-w-lg rounded-2xl p-0 overflow-hidden">
          {selectedCharacter && (
            <>
              <div className="aspect-[4/3] bg-slate-100 relative">
                <img 
                  src={selectedCharacter.image_url} 
                  alt={selectedCharacter.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h2 className="text-2xl font-bold text-white font-manrope">{selectedCharacter.name}</h2>
                  <div className="flex items-center gap-2 text-white/80 mt-1">
                    <Globe className="w-4 h-4" />
                    <span>{selectedCharacter.language}</span>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">Biyografi</h3>
                <p className="text-slate-700 leading-relaxed">{selectedCharacter.bio}</p>
                
                <div className="flex gap-2 mt-6">
                  <Button
                    variant="outline"
                    className="flex-1 rounded-full"
                    onClick={() => {
                      setDetailDialogOpen(false);
                      handleOpenDialog(selectedCharacter);
                    }}
                  >
                    <Pencil className="w-4 h-4 mr-2" />
                    Düzenle
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-full text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={() => {
                      setDetailDialogOpen(false);
                      setCharacterToDelete(selectedCharacter.id);
                      setDeleteDialogOpen(true);
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-manrope">
              {editingCharacter ? "Karakteri Düzenle" : "Yeni Karakter Ekle"}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Image Upload */}
            <div>
              <Label className="text-slate-500 text-xs uppercase tracking-wider mb-2 block">FOTOĞRAF</Label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className={`relative aspect-square w-32 mx-auto rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 ${
                  imagePreview
                    ? "bg-slate-900"
                    : "border-2 border-dashed border-slate-200 hover:border-violet-400 bg-slate-50"
                }`}
              >
                {imagePreview ? (
                  <>
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Upload className="w-6 h-6 text-white" />
                    </div>
                  </>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
                    <Upload className="w-8 h-8 mb-2" />
                    <span className="text-xs">Yükle</span>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            </div>

            {/* Name */}
            <div>
              <Label className="text-slate-500 text-xs uppercase tracking-wider mb-2 block">İSİM</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Örn: Ahmet Yılmaz"
                className="border-slate-200 rounded-xl"
                data-testid="character-name-input"
              />
            </div>

            {/* Language */}
            <div>
              <Label className="text-slate-500 text-xs uppercase tracking-wider mb-2 block">DİL</Label>
              <Select
                value={formData.language}
                onValueChange={(value) => setFormData(prev => ({ ...prev, language: value }))}
              >
                <SelectTrigger className="border-slate-200 rounded-xl" data-testid="character-language-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGES.map((lang) => (
                    <SelectItem key={lang.id} value={lang.name}>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Bio */}
            <div>
              <Label className="text-slate-500 text-xs uppercase tracking-wider mb-2 block">BİYOGRAFİ</Label>
              <Textarea
                value={formData.bio}
                onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                placeholder="Örn: 35 yaş, güler yüzlü ve samimi. Detaylara önem veren..."
                className="border-slate-200 rounded-xl min-h-[80px] resize-none"
                data-testid="character-bio-input"
              />
              <p className="text-xs text-slate-400 mt-1">Yaş, karakter özellikleri ve sunum tarzını kısaca belirtin.</p>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={handleCloseDialog}
              className="rounded-full"
            >
              İptal
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={submitting}
              className="bg-gradient-to-r from-violet-600 to-blue-500 text-white rounded-full"
              data-testid="save-character-btn"
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : editingCharacter ? (
                "Güncelle"
              ) : (
                "Ekle"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-manrope">Karakteri Sil</AlertDialogTitle>
            <AlertDialogDescription>
              Bu karakteri silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-full">İptal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 rounded-full"
              data-testid="confirm-delete-character-btn"
            >
              Sil
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
