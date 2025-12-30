import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Check, ChevronRight, Upload, Plus, Trash2, 
  Sofa, CookingPot, Bed, Bath, Sun, Baby, Monitor, Car,
  Type, Palette, Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ROOM_ICONS = {
  Sofa, CookingPot, Bed, Bath, Sun, Baby, Monitor, Car
};

const FONTS = [
  { id: "inter", name: "Inter", family: "Inter, sans-serif" },
  { id: "manrope", name: "Manrope", family: "Manrope, sans-serif" },
  { id: "roboto", name: "Roboto", family: "Roboto, sans-serif" },
  { id: "poppins", name: "Poppins", family: "Poppins, sans-serif" },
];

const TEXT_COLORS = [
  { id: "white", name: "Beyaz", color: "#ffffff" },
  { id: "black", name: "Siyah", color: "#0f172a" },
  { id: "amber", name: "Altın", color: "#f59e0b" },
  { id: "blue", name: "Mavi", color: "#3b82f6" },
];

const STEPS = [
  { id: 1, title: "Mekan Seçimi", description: "Odaları ekleyin ve fotoğrafları yükleyin" },
  { id: 2, title: "İçerik & Stil", description: "Her oda için metin ve stil belirleyin" },
  { id: 3, title: "Asistan Seçimi", description: "Videonuzu sunacak karakteri seçin" },
];

export default function CreateVideo() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [roomTypes, setRoomTypes] = useState([]);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const [videoTitle, setVideoTitle] = useState("");
  const [rooms, setRooms] = useState([]);
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [roomTypesRes, charactersRes] = await Promise.all([
        axios.get(`${API}/room-types`),
        axios.get(`${API}/characters`)
      ]);
      setRoomTypes(roomTypesRes.data);
      setCharacters(charactersRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Veri yüklenirken hata oluştu");
    } finally {
      setLoading(false);
    }
  };

  const addRoom = (roomType) => {
    const newRoom = {
      id: Date.now(),
      room_type: roomType.id,
      room_name: roomType.name,
      room_icon: roomType.icon,
      image_url: null,
      image_preview: null,
      prompt: "",
      font: "inter",
      text_color: "#ffffff"
    };
    setRooms([...rooms, newRoom]);
  };

  const removeRoom = (roomId) => {
    setRooms(rooms.filter(r => r.id !== roomId));
  };

  const updateRoom = (roomId, field, value) => {
    setRooms(rooms.map(r => r.id === roomId ? { ...r, [field]: value } : r));
  };

  const handleImageUpload = (roomId, file) => {
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        updateRoom(roomId, "image_preview", e.target.result);
        updateRoom(roomId, "image_url", e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return rooms.length > 0 && rooms.every(r => r.image_url);
      case 2:
        return rooms.every(r => r.prompt.trim().length > 0) && videoTitle.trim().length > 0;
      case 3:
        return selectedCharacter !== null;
      default:
        return false;
    }
  };

  const handleSubmit = async () => {
    if (!canProceed()) {
      toast.error("Lütfen tüm alanları doldurun");
      return;
    }

    setSubmitting(true);
    try {
      const videoData = {
        title: videoTitle,
        rooms: rooms.map(r => ({
          room_type: r.room_type,
          image_url: r.image_url,
          prompt: r.prompt,
          font: r.font,
          text_color: r.text_color
        })),
        character_id: selectedCharacter
      };

      await axios.post(`${API}/videos`, videoData);
      toast.success("Video oluşturma talebi alındı! İşlem başlatılıyor...");
      navigate("/my-videos");
    } catch (error) {
      console.error("Error creating video:", error);
      toast.error("Video oluşturulurken hata oluştu");
    } finally {
      setSubmitting(false);
    }
  };

  const RoomIcon = ({ iconName }) => {
    const Icon = ROOM_ICONS[iconName] || Sofa;
    return <Icon className="w-5 h-5" />;
  };

  if (loading) {
    return (
      <div className="p-6 md:p-10 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10" data-testid="create-video-page">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 font-manrope tracking-tight">
          Video Üret
        </h1>
        <p className="text-slate-600 mt-1">
          Emlak videonuzu adım adım oluşturun
        </p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-center mb-10" data-testid="step-indicator">
        {STEPS.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                  currentStep > step.id
                    ? "bg-emerald-500 text-white"
                    : currentStep === step.id
                    ? "bg-amber-500 text-white"
                    : "bg-slate-200 text-slate-500"
                }`}
                data-testid={`step-${step.id}`}
              >
                {currentStep > step.id ? <Check className="w-5 h-5" /> : step.id}
              </div>
              <span className={`text-sm mt-2 font-medium ${
                currentStep >= step.id ? "text-slate-900" : "text-slate-400"
              }`}>
                {step.title}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div className={`w-20 h-1 mx-3 rounded-full transition-colors ${
                currentStep > step.id ? "bg-emerald-500" : "bg-slate-200"
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="max-w-4xl mx-auto">
        {/* Step 1: Room Selection */}
        {currentStep === 1 && (
          <div className="animate-fade-in" data-testid="step-1-content">
            <Card className="border-slate-100 mb-6">
              <CardHeader>
                <CardTitle className="text-xl font-manrope">Oda Tipi Seçin</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {roomTypes.map((roomType) => (
                    <button
                      key={roomType.id}
                      onClick={() => addRoom(roomType)}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl border border-slate-200 hover:border-amber-500 hover:bg-amber-50/50 transition-all duration-200"
                      data-testid={`room-type-${roomType.id}`}
                    >
                      <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                        <RoomIcon iconName={roomType.icon} />
                      </div>
                      <span className="text-sm font-medium text-slate-700">{roomType.name}</span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Added Rooms */}
            {rooms.length > 0 && (
              <Card className="border-slate-100">
                <CardHeader>
                  <CardTitle className="text-xl font-manrope">Eklenen Odalar ({rooms.length})</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {rooms.map((room, index) => (
                    <div
                      key={room.id}
                      className="flex gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200"
                      data-testid={`added-room-${room.id}`}
                    >
                      {/* Room Info */}
                      <div className="flex items-center gap-3 min-w-[120px]">
                        <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                          <RoomIcon iconName={room.room_icon} />
                        </div>
                        <span className="font-medium text-slate-700">{room.room_name}</span>
                      </div>

                      {/* Image Upload */}
                      <div className="flex-1">
                        <ImageUpload
                          room={room}
                          onUpload={(file) => handleImageUpload(room.id, file)}
                        />
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeRoom(room.id)}
                        className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                        data-testid={`remove-room-${room.id}`}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Step 2: Content & Style */}
        {currentStep === 2 && (
          <div className="animate-fade-in space-y-6" data-testid="step-2-content">
            {/* Video Title */}
            <Card className="border-slate-100">
              <CardHeader>
                <CardTitle className="text-xl font-manrope">Video Başlığı</CardTitle>
              </CardHeader>
              <CardContent>
                <Input
                  placeholder="Örn: Kadıköy'de Deniz Manzaralı 3+1 Daire"
                  value={videoTitle}
                  onChange={(e) => setVideoTitle(e.target.value)}
                  className="border-slate-200 focus:border-slate-900 focus:ring-slate-900/10"
                  data-testid="video-title-input"
                />
              </CardContent>
            </Card>

            {/* Room Content */}
            {rooms.map((room, index) => (
              <Card key={room.id} className="border-slate-100">
                <CardHeader className="flex flex-row items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                    <RoomIcon iconName={room.room_icon} />
                  </div>
                  <CardTitle className="text-xl font-manrope">{room.room_name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Image Preview */}
                  {room.image_preview && (
                    <div className="aspect-video rounded-xl overflow-hidden bg-slate-100 mb-4">
                      <img src={room.image_preview} alt={room.room_name} className="w-full h-full object-cover" />
                    </div>
                  )}

                  {/* Prompt */}
                  <div>
                    <Label className="text-slate-700 mb-2 block">Asistan Metni</Label>
                    <Textarea
                      placeholder={`${room.room_name} için asistanın söyleyeceği metin...`}
                      value={room.prompt}
                      onChange={(e) => updateRoom(room.id, "prompt", e.target.value)}
                      className="border-slate-200 focus:border-slate-900 focus:ring-slate-900/10 min-h-[100px]"
                      data-testid={`room-prompt-${room.id}`}
                    />
                  </div>

                  {/* Font & Color */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-slate-700 mb-2 block flex items-center gap-2">
                        <Type className="w-4 h-4" /> Yazı Tipi
                      </Label>
                      <Select
                        value={room.font}
                        onValueChange={(value) => updateRoom(room.id, "font", value)}
                      >
                        <SelectTrigger className="border-slate-200" data-testid={`room-font-${room.id}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {FONTS.map((font) => (
                            <SelectItem key={font.id} value={font.id}>
                              <span style={{ fontFamily: font.family }}>{font.name}</span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-slate-700 mb-2 block flex items-center gap-2">
                        <Palette className="w-4 h-4" /> Metin Rengi
                      </Label>
                      <Select
                        value={room.text_color}
                        onValueChange={(value) => updateRoom(room.id, "text_color", value)}
                      >
                        <SelectTrigger className="border-slate-200" data-testid={`room-color-${room.id}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {TEXT_COLORS.map((color) => (
                            <SelectItem key={color.id} value={color.color}>
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-4 h-4 rounded-full border border-slate-300"
                                  style={{ backgroundColor: color.color }}
                                />
                                {color.name}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Step 3: Character Selection */}
        {currentStep === 3 && (
          <div className="animate-fade-in" data-testid="step-3-content">
            <Card className="border-slate-100">
              <CardHeader>
                <CardTitle className="text-xl font-manrope">Asistan Karakteri Seçin</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {characters.map((character) => (
                    <div
                      key={character.id}
                      onClick={() => setSelectedCharacter(character.id)}
                      className={`relative rounded-xl overflow-hidden cursor-pointer transition-all duration-300 ${
                        selectedCharacter === character.id
                          ? "ring-2 ring-amber-500 ring-offset-2"
                          : "hover:shadow-lg"
                      }`}
                      data-testid={`character-${character.id}`}
                    >
                      <div className="aspect-[3/4] bg-slate-100">
                        <img
                          src={character.image_url}
                          alt={character.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                        <h3 className="text-white font-semibold">{character.name}</h3>
                        <p className="text-white/70 text-sm">{character.role}</p>
                      </div>
                      {selectedCharacter === character.id && (
                        <div className="absolute top-3 right-3 w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                          <Check className="w-5 h-5 text-white" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className="border-slate-200"
            data-testid="prev-step-btn"
          >
            Geri
          </Button>

          {currentStep < 3 ? (
            <Button
              onClick={() => setCurrentStep(currentStep + 1)}
              disabled={!canProceed()}
              className="bg-slate-900 hover:bg-slate-800 text-white gap-2"
              data-testid="next-step-btn"
            >
              İleri <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!canProceed() || submitting}
              className="bg-amber-500 hover:bg-amber-600 text-white font-semibold gap-2 shadow-lg shadow-amber-500/20"
              data-testid="generate-video-btn"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  İşleniyor...
                </>
              ) : (
                <>
                  Video Üret
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// Image Upload Component
function ImageUpload({ room, onUpload }) {
  const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`relative rounded-xl overflow-hidden cursor-pointer transition-all duration-200 ${
        room.image_preview
          ? "aspect-video"
          : "border-2 border-dashed border-slate-300 hover:border-amber-500 hover:bg-amber-50/30 p-4"
      }`}
    >
      {room.image_preview ? (
        <img
          src={room.image_preview}
          alt={room.room_name}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="flex items-center justify-center gap-2 text-slate-500">
          <Upload className="w-5 h-5" />
          <span className="text-sm">Fotoğraf Yükle</span>
        </div>
      )}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
        data-testid={`image-upload-${room.id}`}
      />
    </div>
  );
}
