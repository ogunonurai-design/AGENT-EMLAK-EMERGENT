import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { 
  Check, ChevronRight, ChevronLeft, Upload, Plus, Trash2, 
  Sofa, CookingPot, Bed, Bath, Sun, Baby, Monitor, Car,
  Type, Palette, Loader2, Sparkles, HelpCircle, LayoutGrid,
  Play, Heart, MessageCircle, Send, Bookmark, MoreVertical,
  Volume2, VolumeX, ChevronDown, ChevronUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ROOM_ICONS = {
  Sofa, CookingPot, Bed, Bath, Sun, Baby, Monitor, Car
};

const FONTS = [
  { id: "montserrat", name: "Montserrat", family: "Montserrat, sans-serif" },
  { id: "inter", name: "Inter", family: "Inter, sans-serif" },
  { id: "manrope", name: "Manrope", family: "Manrope, sans-serif" },
  { id: "poppins", name: "Poppins", family: "Poppins, sans-serif" },
];

const TEXT_COLORS = [
  { id: "white", name: "Beyaz", color: "#ffffff" },
  { id: "black", name: "Siyah", color: "#0f172a" },
  { id: "violet", name: "Mor", color: "#7c3aed" },
  { id: "blue", name: "Mavi", color: "#3b82f6" },
];

const QUICK_TAGS = ["Geniş", "Doğal Işık Alan", "Manzaralı", "Modern Tasarım"];

const STEPS = [
  { id: 1, title: "İçerik & Sahne", description: "Odaları ekleyin ve içerik girin" },
  { id: 2, title: "Karakter", description: "Sunucu karakteri seçin" },
  { id: 3, title: "Onay", description: "İnceleyin ve üretin" },
];

export default function CreateVideo() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [roomTypes, setRoomTypes] = useState([]);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const [videoTitle, setVideoTitle] = useState("Yeni Emlak Tanıtımı");
  const [rooms, setRooms] = useState([]);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [expandedCharacter, setExpandedCharacter] = useState(null);
  const [videoMuted, setVideoMuted] = useState(true);
  const exampleVideoRef = useRef(null);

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
      // No auto-add room - user will select from dropdown
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Veri yüklenirken hata oluştu");
    } finally {
      setLoading(false);
    }
  };

  const addRoomWithType = (roomType) => {
    const newRoom = {
      id: Date.now(),
      room_type: roomType.id,
      room_name: roomType.name,
      room_icon: roomType.icon,
      image_url: null,
      image_preview: null,
      prompt: "",
      font: "montserrat",
      text_color: "#ffffff"
    };
    setRooms(prev => [...prev, newRoom]);
  };

  const removeRoom = (roomId) => {
    setRooms(rooms.filter(r => r.id !== roomId));
  };

  const updateRoom = (roomId, field, value) => {
    setRooms(rooms.map(r => r.id === roomId ? { ...r, [field]: value } : r));
  };

  const handleRoomTypeChange = (roomId, newTypeId) => {
    const roomType = roomTypes.find(r => r.id === newTypeId);
    if (roomType) {
      setRooms(rooms.map(r => r.id === roomId ? { 
        ...r, 
        room_type: roomType.id,
        room_name: roomType.name,
        room_icon: roomType.icon
      } : r));
    }
  };

  const handleImageUpload = (roomId, file) => {
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target.result;
        setRooms(prevRooms => prevRooms.map(r => 
          r.id === roomId 
            ? { ...r, image_preview: imageData, image_url: imageData }
            : r
        ));
      };
      reader.readAsDataURL(file);
    }
  };

  const addQuickTag = (roomId, tag) => {
    const room = rooms.find(r => r.id === roomId);
    if (room) {
      const newPrompt = room.prompt ? `${room.prompt} ${tag}` : tag;
      updateRoom(roomId, "prompt", newPrompt);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return rooms.length > 0 && rooms.every(r => r.image_url && r.prompt.trim().length > 0);
      case 2:
        return selectedCharacter !== null;
      case 3:
        return true;
      default:
        return false;
    }
  };

  const handleSubmit = async () => {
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
      toast.success("Video oluşturma talebi alındı!");
      navigate("/my-videos");
    } catch (error) {
      console.error("Error creating video:", error);
      toast.error("Video oluşturulurken hata oluştu");
    } finally {
      setSubmitting(false);
    }
  };

  const RoomIcon = ({ iconName, className = "w-5 h-5" }) => {
    const Icon = ROOM_ICONS[iconName] || Sofa;
    return <Icon className={className} />;
  };

  if (loading) {
    return (
      <div className="p-8 md:p-12 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-violet-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen animated-gradient-bg" data-testid="create-video-page">
      <div className="p-4 md:p-8 lg:p-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <Link to="/dashboard" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Geri</span>
          </Link>
          <span className="text-sm text-slate-500 font-medium">ADIM {currentStep} / 3</span>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-8 md:mb-12 relative" data-testid="step-indicator">
          {/* Progress line background */}
          <div className="absolute top-5 left-[15%] right-[15%] md:left-1/4 md:right-1/4 h-1 bg-slate-200 rounded-full -z-10" />
          {/* Progress line active */}
          <div 
            className="absolute top-5 left-[15%] md:left-1/4 h-1 bg-gradient-to-r from-violet-600 to-blue-500 rounded-full -z-10 transition-all duration-500"
            style={{ width: `${((currentStep - 1) / 2) * 70}%` }}
          />
          
          <div className="flex items-center justify-between w-full max-w-md md:max-w-2xl">
            {STEPS.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center relative">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className={`w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 z-10 ${
                    currentStep > step.id
                      ? "bg-emerald-500 text-white"
                      : currentStep === step.id
                      ? "bg-gradient-to-br from-violet-600 to-blue-500 text-white shadow-lg shadow-violet-500/30"
                      : "bg-slate-100 text-slate-400 border-2 border-slate-200"
                  }`}
                  data-testid={`step-${step.id}`}
                >
                  {currentStep > step.id ? <Check className="w-4 h-4 md:w-5 md:h-5" /> : step.id}
                </motion.div>
                <span className={`text-xs md:text-sm mt-2 font-medium text-center ${
                  currentStep >= step.id ? "text-slate-900" : "text-slate-400"
                }`}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-4xl mx-auto px-0 md:px-4">
          <AnimatePresence mode="wait">
            {/* Step 1: Room & Content */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                data-testid="step-1-content"
              >
                <Card className="glass-card border-white/40 shadow-2xl rounded-2xl md:rounded-3xl overflow-hidden">
                  <CardContent className="p-4 md:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
                      <div>
                        <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-manrope">Oda & İçerik Bilgileri</h2>
                        <p className="text-slate-500 mt-1 text-sm md:text-base">Videonun ana sahnesini oluşturacak görseli ve metni girin.</p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            className="bg-gradient-to-r from-violet-600 to-blue-500 text-white rounded-full gap-2 shadow-lg shadow-violet-500/25"
                            data-testid="add-room-btn"
                          >
                            <Plus className="w-4 h-4" />
                            Oda Ekle
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56 rounded-xl p-2">
                          {roomTypes.map((roomType) => (
                            <DropdownMenuItem 
                              key={roomType.id}
                              onClick={() => addRoomWithType(roomType)}
                              className="flex items-center justify-between py-3 px-4 rounded-lg cursor-pointer"
                              data-testid={`add-room-${roomType.id}`}
                            >
                              <span className="font-medium">{roomType.name}</span>
                              <ChevronRight className="w-4 h-4 text-slate-400" />
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    {/* Video Title */}
                    <div className="mb-6 md:mb-8">
                      <Label className="text-slate-500 text-xs uppercase tracking-wider mb-2 block">PROJE BAŞLIĞI</Label>
                      <Input
                        value={videoTitle}
                        onChange={(e) => setVideoTitle(e.target.value)}
                        className="border-slate-200 rounded-xl h-11 md:h-12 text-base md:text-lg"
                        data-testid="video-title-input"
                      />
                    </div>

                    {/* Rooms */}
                    <div className="space-y-4 md:space-y-6">
                      {rooms.length === 0 ? (
                        <div className="p-8 md:p-12 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200 text-center">
                          <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
                            <LayoutGrid className="w-7 h-7 md:w-8 md:h-8 text-slate-400" />
                          </div>
                          <p className="text-slate-500 font-medium text-sm md:text-base">Başlamak için yukarıdan "Oda Ekle" butonuna tıklayın.</p>
                        </div>
                      ) : (
                        rooms.map((room, index) => (
                        <motion.div
                          key={room.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 md:p-6 bg-white rounded-2xl border border-slate-100 shadow-sm"
                          data-testid={`room-${room.id}`}
                        >
                          <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                            <div className="w-3 h-3 rounded-full bg-violet-500" />
                            <Select
                              value={room.room_type}
                              onValueChange={(value) => handleRoomTypeChange(room.id, value)}
                            >
                              <SelectTrigger className="w-32 md:w-40 border-0 bg-transparent text-base md:text-lg font-semibold p-0 h-auto" data-testid={`room-type-select-${room.id}`}>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {roomTypes.map((type) => (
                                  <SelectItem key={type.id} value={type.id}>
                                    {type.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <button
                              onClick={() => removeRoom(room.id)}
                              className="ml-auto p-2 text-slate-400 hover:text-red-500 transition-colors"
                              data-testid={`remove-room-${room.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                            {/* Image Upload */}
                            <div>
                              <ImageUpload
                                room={room}
                                onUpload={(file) => handleImageUpload(room.id, file)}
                              />
                            </div>

                            {/* Prompt & Style */}
                            <div className="space-y-4">
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <Label className="text-slate-500 text-xs uppercase tracking-wider">PROMPT / SENARYO</Label>
                                  <button className="flex items-center gap-1 text-xs text-slate-400 hover:text-violet-600 transition-colors">
                                    <HelpCircle className="w-3 h-3" />
                                    Asistan ne konuşsun?
                                  </button>
                                </div>
                                <Textarea
                                  placeholder={`Örn: Bu geniş salon, yerden tavana pencereleriyle gün boyu ışık alıyor. Modern mobilyalar ve ferah tasarımıyla aileniz için harika bir yaşam alanı sunuyor...`}
                                  value={room.prompt}
                                  onChange={(e) => updateRoom(room.id, "prompt", e.target.value)}
                                  className="border-slate-200 rounded-xl min-h-[120px] resize-none"
                                  data-testid={`room-prompt-${room.id}`}
                                />
                              </div>

                              {/* Font & Color */}
                              <div className="p-4 bg-slate-50 rounded-xl">
                                <div className="flex items-center gap-2 mb-3">
                                  <Type className="w-4 h-4 text-slate-400" />
                                  <span className="text-xs text-slate-500 uppercase tracking-wider">ALT YAZI ÖZELLEŞTİR (OPSİYONEL)</span>
                                </div>
                                <div className="flex items-center gap-4">
                                  <div className="flex items-center gap-2">
                                    <Palette className="w-4 h-4 text-slate-400" />
                                    <input
                                      type="color"
                                      value={room.text_color}
                                      onChange={(e) => updateRoom(room.id, "text_color", e.target.value)}
                                      className="w-8 h-8 rounded-lg border border-slate-200 cursor-pointer"
                                    />
                                    <span className="text-sm text-slate-500">{room.text_color}</span>
                                  </div>
                                  <Select
                                    value={room.font}
                                    onValueChange={(value) => updateRoom(room.id, "font", value)}
                                  >
                                    <SelectTrigger className="w-40 border-slate-200 rounded-lg" data-testid={`room-font-${room.id}`}>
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
                              </div>

                              {/* Quick Tags */}
                              <div className="flex flex-wrap gap-2">
                                {QUICK_TAGS.map((tag) => (
                                  <button
                                    key={tag}
                                    onClick={() => addQuickTag(room.id, tag)}
                                    className="px-3 py-1 rounded-full text-xs md:text-sm font-medium bg-slate-100 text-slate-600 hover:bg-violet-100 hover:text-violet-700 transition-colors"
                                  >
                                    {tag}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Step 2: Character Selection */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                data-testid="step-2-content"
              >
                <Card className="glass-card border-white/40 shadow-2xl rounded-2xl md:rounded-3xl overflow-hidden">
                  <CardContent className="p-4 md:p-8">
                    <div className="text-center mb-6 md:mb-10">
                      <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-manrope">Asistan Karakteri Seçin</h2>
                      <p className="text-slate-500 mt-2 text-sm md:text-base">Videonuzu sunacak yapay zeka karakterini belirleyin</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                      {characters.map((character) => (
                        <motion.div
                          key={character.id}
                          whileHover={{ scale: 1.02, y: -4 }}
                          className="relative"
                          data-testid={`character-${character.id}`}
                        >
                          <div
                            onClick={() => setSelectedCharacter(character.id)}
                            className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 ${
                              selectedCharacter === character.id
                                ? "ring-4 ring-violet-500 ring-offset-2 shadow-2xl shadow-violet-500/20"
                                : "hover:shadow-xl"
                            }`}
                          >
                            {/* 9:16 Aspect Ratio Image */}
                            <div className="aspect-[9/16] bg-slate-100">
                              <img
                                src={character.image_url}
                                alt={character.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            
                            {/* Overlay with text */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className="text-white font-semibold text-base md:text-lg">{character.name}</h3>
                                  <p className="text-violet-300 text-sm">{character.language}</p>
                                </div>
                                {selectedCharacter === character.id && (
                                  <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-blue-500 rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
                                    <Check className="w-4 h-4 text-white" />
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          {/* More Details Button */}
                          <button
                            onClick={() => setExpandedCharacter(expandedCharacter === character.id ? null : character.id)}
                            className="w-full mt-2 py-2 text-xs text-slate-500 hover:text-violet-600 transition-colors flex items-center justify-center gap-1"
                          >
                            {expandedCharacter === character.id ? (
                              <>Gizle <ChevronUp className="w-3 h-3" /></>
                            ) : (
                              <>Daha fazla detay <ChevronDown className="w-3 h-3" /></>
                            )}
                          </button>
                          
                          {/* Expanded Bio */}
                          <AnimatePresence>
                            {expandedCharacter === character.id && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 leading-relaxed">
                                  {character.bio}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Step 3: Review & Generate */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                data-testid="step-3-content"
              >
                <Card className="glass-card border-white/40 shadow-2xl rounded-2xl md:rounded-3xl overflow-hidden">
                  <CardContent className="p-4 md:p-8">
                    <div className="text-center mb-6 md:mb-10">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-violet-100 to-blue-100 flex items-center justify-center mx-auto mb-4">
                        <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-violet-600" />
                      </div>
                      <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-manrope">Video Üretmeye Hazır!</h2>
                      <p className="text-slate-500 mt-2 text-sm md:text-base">Seçimlerinizi gözden geçirin ve video üretimini başlatın</p>
                    </div>

                    {/* Example Video Preview - Mobile Mockup */}
                    <div className="mb-6 md:mb-8">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-2 h-2 rounded-full bg-violet-500" />
                        <h3 className="font-semibold text-slate-900 text-sm md:text-base">Videonuz bu şekilde gözükecektir</h3>
                      </div>
                      
                      {/* Mobile Phone Mockup */}
                      <div className="flex justify-center">
                        <div className="relative">
                          {/* Phone Frame */}
                          <div className="relative w-[220px] h-[460px] md:w-[280px] md:h-[580px] bg-slate-900 rounded-[2rem] md:rounded-[3rem] p-2 md:p-3 shadow-2xl">
                            {/* Phone Notch */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 md:w-32 h-5 md:h-7 bg-slate-900 rounded-b-xl md:rounded-b-2xl z-20" />
                            
                            {/* Phone Screen */}
                            <div className="relative w-full h-full bg-white rounded-[1.5rem] md:rounded-[2.2rem] overflow-hidden">
                              {/* Instagram-like Header */}
                              <div className="bg-white border-b border-slate-100 px-3 md:px-4 py-2 md:py-3 flex items-center justify-between">
                                <div className="flex items-center gap-2 md:gap-3">
                                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center">
                                    <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-white" />
                                  </div>
                                  <div>
                                    <p className="text-[10px] md:text-xs font-semibold text-slate-900">agent_emlak</p>
                                    <p className="text-[8px] md:text-[10px] text-slate-500">Sponsorlu</p>
                                  </div>
                                </div>
                                <MoreVertical className="w-3 h-3 md:w-4 md:h-4 text-slate-400" />
                              </div>
                              
                              {/* Video Area - Example Video */}
                              <div 
                                className="relative bg-slate-900 cursor-pointer" 
                                style={{ height: '250px' }} 
                                data-testid="example-video-container"
                                onClick={() => {
                                  setVideoMuted(!videoMuted);
                                  if (exampleVideoRef.current) {
                                    exampleVideoRef.current.muted = !videoMuted;
                                  }
                                }}
                              >
                                <video
                                  ref={exampleVideoRef}
                                  className="w-full h-full object-cover"
                                  autoPlay
                                  loop
                                  muted={videoMuted}
                                  playsInline
                                >
                                  <source src="https://customer-assets.emergentagent.com/job_a6205360-e67f-4706-871d-fdf8728fd96f/artifacts/nh10f7f5_video%201.mp4" type="video/mp4" />
                                </video>
                                {/* Sound Toggle Indicator */}
                                <div className="absolute bottom-2 right-2 md:bottom-3 md:right-3 w-6 h-6 md:w-8 md:h-8 rounded-full bg-black/50 flex items-center justify-center backdrop-blur-sm transition-all hover:bg-black/70">
                                  {videoMuted ? (
                                    <VolumeX className="w-3 h-3 md:w-4 md:h-4 text-white" />
                                  ) : (
                                    <Volume2 className="w-3 h-3 md:w-4 md:h-4 text-white" />
                                  )}
                                </div>
                                {/* Tap for sound hint */}
                                {videoMuted && (
                                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    <div className="bg-black/40 backdrop-blur-sm rounded-full px-3 py-1 md:px-4 md:py-2 flex items-center gap-2 animate-pulse">
                                      <VolumeX className="w-3 h-3 md:w-4 md:h-4 text-white" />
                                      <span className="text-white text-[10px] md:text-xs font-medium">Ses için dokun</span>
                                    </div>
                                  </div>
                                )}
                              </div>
                              
                              {/* Instagram-like Actions */}
                              <div className="bg-white px-3 md:px-4 py-2 md:py-3 border-t border-slate-100">
                                <div className="flex items-center justify-between mb-1 md:mb-2">
                                  <div className="flex items-center gap-3 md:gap-4">
                                    <Heart className="w-4 h-4 md:w-5 md:h-5 text-slate-700" />
                                    <MessageCircle className="w-4 h-4 md:w-5 md:h-5 text-slate-700" />
                                    <Send className="w-4 h-4 md:w-5 md:h-5 text-slate-700" />
                                  </div>
                                  <Bookmark className="w-4 h-4 md:w-5 md:h-5 text-slate-700" />
                                </div>
                                <p className="text-[10px] md:text-xs font-semibold text-slate-900">1.234 beğenme</p>
                                <p className="text-[10px] md:text-xs text-slate-600 mt-1 line-clamp-1">
                                  <span className="font-semibold">agent_emlak</span> {videoTitle}
                                </p>
                              </div>
                            </div>
                          </div>
                          
                          {/* Decorative elements */}
                          <div className="absolute -z-10 top-10 -left-10 w-20 h-20 bg-violet-200 rounded-full blur-2xl opacity-50" />
                          <div className="absolute -z-10 bottom-10 -right-10 w-24 h-24 bg-blue-200 rounded-full blur-2xl opacity-50" />
                        </div>
                      </div>
                      
                      <p className="text-center text-slate-400 text-sm mt-4">
                        * Videonuz sosyal medyada bu şekilde görünecektir
                      </p>
                    </div>

                    {/* Summary */}
                    <div className="bg-slate-50 rounded-xl md:rounded-2xl p-4 md:p-6 mb-6 md:mb-8">
                      <h3 className="font-semibold text-slate-900 mb-3 md:mb-4 text-sm md:text-base">Özet</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 text-sm">
                        <div>
                          <span className="text-slate-500">Proje Adı:</span>
                          <span className="ml-2 text-slate-900 font-medium">{videoTitle}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">Oda Sayısı:</span>
                          <span className="ml-2 text-slate-900 font-medium">{rooms.length}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">Karakter:</span>
                          <span className="ml-2 text-slate-900 font-medium">
                            {characters.find(c => c.id === selectedCharacter)?.name || "-"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Room Previews */}
                    <div className="mb-6 md:mb-8">
                      <h3 className="font-semibold text-slate-900 mb-3 md:mb-4 text-sm md:text-base">Seçilen Odalar</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
                        {rooms.map((room) => (
                          <div key={room.id} className="relative aspect-video rounded-lg md:rounded-xl overflow-hidden bg-slate-100 group">
                            {room.image_preview && (
                              <img src={room.image_preview} alt={room.room_name} className="w-full h-full object-cover" />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2 md:p-3">
                              <span className="text-white text-xs md:text-sm font-medium">{room.room_name}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Generate Button */}
                    <Button
                      onClick={handleSubmit}
                      disabled={submitting}
                      className="w-full bg-gradient-to-r from-violet-600 to-blue-500 text-white font-semibold py-5 md:py-6 text-base md:text-lg rounded-full shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 transition-all btn-shine"
                      data-testid="generate-video-btn"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin mr-2" />
                          Video Üretiliyor...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5 mr-2" />
                          Video Üret
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
              className="border-slate-200 rounded-full px-6"
              data-testid="prev-step-btn"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Geri
            </Button>

            {currentStep < 3 && (
              <Button
                onClick={() => setCurrentStep(currentStep + 1)}
                disabled={!canProceed()}
                className="bg-gradient-to-r from-violet-600 to-blue-500 text-white rounded-full px-8 shadow-lg shadow-violet-500/25 disabled:opacity-50 disabled:shadow-none"
                data-testid="next-step-btn"
              >
                Sonraki Adım
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
          </div>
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
      className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 aspect-video group ${
        room.image_preview
          ? "bg-slate-900"
          : "border-2 border-dashed border-slate-200 hover:border-violet-400 bg-slate-50/50 hover:bg-violet-50/30"
      }`}
      data-testid={`image-upload-zone-${room.id}`}
    >
      {room.image_preview ? (
        <>
          <img
            src={room.image_preview}
            alt={room.room_name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="bg-white/90 rounded-full px-4 py-2 flex items-center gap-2">
              <Upload className="w-4 h-4 text-slate-700" />
              <span className="text-sm font-medium text-slate-700">Değiştir</span>
            </div>
          </div>
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
          <Upload className="w-8 h-8 mb-2" />
          <span className="text-sm font-medium">Fotoğraf Yükle</span>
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
