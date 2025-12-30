# Agent Emlak - PRD (Product Requirements Document)

## Proje Özeti
Agent Emlak, emlak profesyonelleri için ev fotoğraflarını video tanıtımlarına dönüştüren bir dashboard uygulamasıdır.

## Orijinal Problem Statement
Kullanıcılar ev fotoğrafı yüklesinler ve o ev fotoğrafı evi tanıtan bir insan sayesinde videoya dönüşecek. Multi-step wizard akışı ile oda seçimi, prompt girişi, karakter seçimi ve video üretimi yapılacak.

## Kullanıcı Personası
- **Emlak Danışmanları**: Mülk tanıtım videoları oluşturmak isteyen profesyoneller
- **Ev Sahipleri**: Evlerini tanıtan videolar oluşturmak isteyen bireyler

## Temel Gereksinimler (Core Requirements)
- ✅ Dashboard ana sayfa (istatistikler, son videolar)
- ✅ Sidebar navigasyonu (Ana Sayfa, Video Üret, Videolarım)
- ✅ Multi-step video oluşturma wizard
- ✅ Oda tipi seçimi (Salon, Mutfak, Yatak Odası, Banyo vb.)
- ✅ Fotoğraf yükleme
- ✅ Prompt girişi (asistanın konuşma metni)
- ✅ Font ve renk seçimi
- ✅ Karakter seçimi
- ✅ Video üretimi (şimdilik MOCK - n8n entegrasyonu sonra)
- ✅ Videolarım galerisi
- ✅ Video silme

## İmplemente Edilenler (Aralık 2025)
### Backend
- FastAPI server
- MongoDB entegrasyonu
- API endpoints: /api/stats, /api/characters, /api/room-types, /api/videos (CRUD)

### Frontend
- React + Tailwind CSS
- Shadcn UI komponetleri
- SidebarLayout
- Dashboard sayfası
- CreateVideo (3 adımlı wizard)
- MyVideos galerisi
- Türkçe arayüz

## Backlog (Öncelik Sırasına Göre)

### P0 - Kritik
- [ ] n8n video üretimi entegrasyonu

### P1 - Önemli
- [ ] Kullanıcı kimlik doğrulama (Auth)
- [ ] Gerçek video oynatıcı
- [ ] Video indirme özelliği

### P2 - İyi Olurdu
- [ ] Video düzenleme
- [ ] Şablonlar
- [ ] Paylaşım özellikleri

## Sonraki Adımlar
1. n8n webhook entegrasyonu için endpoint hazırlama
2. Auth sistemi ekleme (JWT veya Google Auth)
3. Video işleme durumu için WebSocket bildirimleri
