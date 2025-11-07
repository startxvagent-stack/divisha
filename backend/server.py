from fastapi import FastAPI, APIRouter, HTTPException, UploadFile, File
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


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
class ContactForm(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    company: Optional[str] = None
    email: EmailStr
    phone: Optional[str] = None
    project_type: Optional[str] = None
    budget_range: Optional[str] = None
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactFormCreate(BaseModel):
    name: str
    company: Optional[str] = None
    email: EmailStr
    phone: Optional[str] = None
    project_type: Optional[str] = None
    budget_range: Optional[str] = None
    message: str

class NewsletterSubscription(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    subscribed_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class NewsletterSubscriptionCreate(BaseModel):
    email: EmailStr

class CareerApplication(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    full_name: str
    email: EmailStr
    phone: str
    position: str
    experience_years: Optional[int] = None
    linkedin_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    cover_letter: Optional[str] = None
    applied_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class CareerApplicationCreate(BaseModel):
    full_name: str
    email: EmailStr
    phone: str
    position: str
    experience_years: Optional[int] = None
    linkedin_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    cover_letter: Optional[str] = None


# Routes
@api_router.get("/")
async def root():
    return {"message": "Divisha Group API"}

@api_router.post("/contact", response_model=ContactForm)
async def submit_contact_form(input: ContactFormCreate):
    contact_dict = input.model_dump()
    contact_obj = ContactForm(**contact_dict)
    
    doc = contact_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    await db.contact_forms.insert_one(doc)
    return contact_obj

@api_router.post("/newsletter", response_model=NewsletterSubscription)
async def subscribe_newsletter(input: NewsletterSubscriptionCreate):
    # Check if email already exists
    existing = await db.newsletter_subscriptions.find_one({"email": input.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already subscribed")
    
    subscription_dict = input.model_dump()
    subscription_obj = NewsletterSubscription(**subscription_dict)
    
    doc = subscription_obj.model_dump()
    doc['subscribed_at'] = doc['subscribed_at'].isoformat()
    
    await db.newsletter_subscriptions.insert_one(doc)
    return subscription_obj

@api_router.post("/careers/apply", response_model=CareerApplication)
async def submit_career_application(input: CareerApplicationCreate):
    application_dict = input.model_dump()
    application_obj = CareerApplication(**application_dict)
    
    doc = application_obj.model_dump()
    doc['applied_at'] = doc['applied_at'].isoformat()
    
    await db.career_applications.insert_one(doc)
    return application_obj

@api_router.get("/careers/openings")
async def get_job_openings():
    return [
        {
            "id": "1",
            "title": "Senior Full Stack Engineer",
            "location": "Kochi / Remote",
            "type": "Full-time",
            "department": "Engineering",
            "description": "Build scalable web applications using React, Node.js, and cloud technologies.",
            "requirements": [
                "5+ years of full-stack development experience",
                "Strong expertise in React, Node.js, MongoDB",
                "Experience with AWS/Azure/GCP",
                "Knowledge of microservices architecture"
            ]
        },
        {
            "id": "2",
            "title": "DevOps Engineer",
            "location": "Mumbai / Hybrid",
            "type": "Full-time",
            "department": "Infrastructure",
            "description": "Manage cloud infrastructure, CI/CD pipelines, and automation.",
            "requirements": [
                "3+ years of DevOps experience",
                "Expertise in Docker, Kubernetes, Terraform",
                "Strong scripting skills (Python, Bash)",
                "Experience with monitoring tools"
            ]
        },
        {
            "id": "3",
            "title": "Digital Marketing Manager",
            "location": "Bengaluru / Remote",
            "type": "Full-time",
            "department": "Growth",
            "description": "Lead digital marketing campaigns, SEO, PPC, and performance optimization.",
            "requirements": [
                "4+ years in digital marketing",
                "Proven track record with SEO and paid advertising",
                "Experience with analytics and CRO",
                "Strong communication skills"
            ]
        },
        {
            "id": "4",
            "title": "UI/UX Designer",
            "location": "Kochi / Hybrid",
            "type": "Full-time",
            "department": "Design",
            "description": "Create beautiful, user-centric designs for web and mobile applications.",
            "requirements": [
                "3+ years of UI/UX design experience",
                "Proficiency in Figma, Adobe XD",
                "Strong portfolio showcasing web/mobile designs",
                "Understanding of design systems"
            ]
        },
        {
            "id": "5",
            "title": "Product Manager",
            "location": "Mumbai / Remote",
            "type": "Full-time",
            "department": "Product",
            "description": "Drive product strategy and roadmap for our SaaS products.",
            "requirements": [
                "5+ years in product management",
                "Experience with B2B SaaS products",
                "Strong analytical and communication skills",
                "Technical background preferred"
            ]
        }
    ]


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