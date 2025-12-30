from fastapi import FastAPI, APIRouter, HTTPException, UploadFile, File, Form
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import base64

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models
class RoomData(BaseModel):
    room_type: str
    image_url: Optional[str] = None
    image_base64: Optional[str] = None
    prompt: str
    font: str = "Inter"
    text_color: str = "#ffffff"

class VideoCreate(BaseModel):
    title: str
    rooms: List[RoomData]
    character_id: str

class Video(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    rooms: List[RoomData]
    character_id: str
    character_name: Optional[str] = None
    status: str = "processing"
    thumbnail_url: Optional[str] = None
    video_url: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Character(BaseModel):
    id: str
    name: str
    language: str
    bio: str
    image_url: str

class RoomType(BaseModel):
    id: str
    name: str
    icon: str

class StatsResponse(BaseModel):
    total_videos: int
    active_listings: int
    total_views: int
    credits: int

# Predefined characters - will be stored in DB
DEFAULT_CHARACTERS = [
    {
        "id": "ahmet",
        "name": "Ahmet Yılmaz",
        "language": "Türkçe",
        "bio": "35 yaş, güler yüzlü ve samimi. Detaylara önem veren, güven veren bir anlatım tarzı.",
        "image_url": "https://images.unsplash.com/photo-1604783125462-37d81c7385e6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjByZWFsJTIwZXN0YXRlJTIwYWdlbnQlMjBwb3J0cmFpdCUyMHN0dWRpbyUyMGJhY2tncm91bmR8ZW58MHx8fHwxNzY3MTMwMTc5fDA&ixlib=rb-4.1.0&q=85"
    },
    {
        "id": "zeynep",
        "name": "Zeynep Kaya",
        "language": "Türkçe",
        "bio": "28 yaş, enerjik ve profesyonel. Modern ve dinamik sunum tarzıyla dikkat çeker.",
        "image_url": "https://images.unsplash.com/photo-1637180810749-10ec192315d4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHw0fHxwcm9mZXNzaW9uYWwlMjByZWFsJTIwZXN0YXRlJTIwYWdlbnQlMjBwb3J0cmFpdCUyMHN0dWRpbyUyMGJhY2tncm91bmR8ZW58MHx8fHwxNzY3MTMwMTc5fDA&ixlib=rb-4.1.0&q=85"
    },
    {
        "id": "can",
        "name": "Can Demir",
        "language": "Türkçe",
        "bio": "42 yaş, sakin ve bilgili. Teknik detayları anlaşılır şekilde aktaran uzman bir ses.",
        "image_url": "https://images.unsplash.com/photo-1675277714353-376f525d935a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjByZWFsJTIwZXN0YXRlJTIwYWdlbnQlMjBwb3J0cmFpdCUyMHN0dWRpbyUyMGJhY2tncm91bmR8ZW58MHx8fHwxNzY3MTMwMTc5fDA&ixlib=rb-4.1.0&q=85"
    }
]

# Predefined room types
ROOM_TYPES = [
    RoomType(id="salon", name="Salon", icon="Sofa"),
    RoomType(id="mutfak", name="Mutfak", icon="CookingPot"),
    RoomType(id="yatak_odasi", name="Yatak Odası", icon="Bed"),
    RoomType(id="banyo", name="Banyo", icon="Bath"),
    RoomType(id="balkon", name="Balkon", icon="Sun"),
    RoomType(id="cocuk_odasi", name="Çocuk Odası", icon="Baby"),
    RoomType(id="calisma_odasi", name="Çalışma Odası", icon="Monitor"),
    RoomType(id="garaj", name="Garaj", icon="Car"),
]

# Character CRUD Models
class CharacterCreate(BaseModel):
    name: str
    language: str
    bio: str
    image_url: str

class CharacterUpdate(BaseModel):
    name: Optional[str] = None
    language: Optional[str] = None
    bio: Optional[str] = None
    image_url: Optional[str] = None

# Routes
@api_router.get("/")
async def root():
    return {"message": "Agent Emlak API"}

# Initialize default characters if not exist
async def init_characters():
    count = await db.characters.count_documents({})
    if count == 0:
        await db.characters.insert_many(DEFAULT_CHARACTERS)

@api_router.get("/characters", response_model=List[Character])
async def get_characters():
    await init_characters()
    characters = await db.characters.find({}, {"_id": 0}).to_list(100)
    return characters

@api_router.post("/characters", response_model=Character)
async def create_character(character: CharacterCreate):
    new_character = {
        "id": str(uuid.uuid4()),
        "name": character.name,
        "language": character.language,
        "bio": character.bio,
        "image_url": character.image_url
    }
    await db.characters.insert_one(new_character)
    return Character(**new_character)

@api_router.put("/characters/{character_id}", response_model=Character)
async def update_character(character_id: str, character: CharacterUpdate):
    update_data = {k: v for k, v in character.model_dump().items() if v is not None}
    
    if not update_data:
        raise HTTPException(status_code=400, detail="Güncellenecek veri yok")
    
    result = await db.characters.update_one(
        {"id": character_id},
        {"$set": update_data}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Karakter bulunamadı")
    
    updated = await db.characters.find_one({"id": character_id}, {"_id": 0})
    return Character(**updated)

@api_router.delete("/characters/{character_id}")
async def delete_character(character_id: str):
    result = await db.characters.delete_one({"id": character_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Karakter bulunamadı")
    
    return {"message": "Karakter silindi"}

@api_router.get("/room-types", response_model=List[RoomType])
async def get_room_types():
    return ROOM_TYPES

@api_router.get("/stats", response_model=StatsResponse)
async def get_stats():
    total_videos = await db.videos.count_documents({})
    return StatsResponse(
        total_videos=total_videos,
        active_listings=12,
        total_views=1250,
        credits=100
    )

@api_router.post("/videos", response_model=Video)
async def create_video(video_data: VideoCreate):
    # Find character name
    character = next((c for c in CHARACTERS if c.id == video_data.character_id), None)
    character_name = character.name if character else "Bilinmiyor"
    
    # Get thumbnail from first room
    thumbnail_url = None
    if video_data.rooms and len(video_data.rooms) > 0:
        first_room = video_data.rooms[0]
        thumbnail_url = first_room.image_url or first_room.image_base64
    
    video = Video(
        title=video_data.title,
        rooms=video_data.rooms,
        character_id=video_data.character_id,
        character_name=character_name,
        status="processing",
        thumbnail_url=thumbnail_url
    )
    
    doc = video.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.videos.insert_one(doc)
    return video

@api_router.get("/videos", response_model=List[Video])
async def get_videos():
    videos = await db.videos.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    
    for video in videos:
        if isinstance(video.get('created_at'), str):
            video['created_at'] = datetime.fromisoformat(video['created_at'])
    
    return videos

@api_router.get("/videos/{video_id}", response_model=Video)
async def get_video(video_id: str):
    video = await db.videos.find_one({"id": video_id}, {"_id": 0})
    
    if not video:
        raise HTTPException(status_code=404, detail="Video bulunamadı")
    
    if isinstance(video.get('created_at'), str):
        video['created_at'] = datetime.fromisoformat(video['created_at'])
    
    return video

@api_router.delete("/videos/{video_id}")
async def delete_video(video_id: str):
    result = await db.videos.delete_one({"id": video_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Video bulunamadı")
    
    return {"message": "Video silindi"}

@api_router.patch("/videos/{video_id}/status")
async def update_video_status(video_id: str, status: str):
    result = await db.videos.update_one(
        {"id": video_id},
        {"$set": {"status": status}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Video bulunamadı")
    
    return {"message": "Video durumu güncellendi"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
