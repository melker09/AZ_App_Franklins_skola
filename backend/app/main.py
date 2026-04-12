import os
from typing import List, Optional
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from pydantic import BaseModel
import datetime
import google.generativeai as genai

# --- Configuration ---
DATABASE_URL = "sqlite:///./pillpal.db"
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "YOUR_GEMINI_API_KEY_HERE")

# Configure Gemini
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel('gemini-pro')

# --- Database Setup ---
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Medication(Base):
    __tablename__ = "medications"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    dosage = Column(String)
    time = Column(String) # Format "HH:MM"

class SymptomLog(Base):
    __tablename__ = "symptom_logs"
    id = Column(Integer, primary_key=True, index=True)
    energy_level = Column(Integer) # 1-5
    symptoms = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)

Base.metadata.create_all(bind=engine)

# --- Pydantic Schemas ---
class MedicationCreate(BaseModel):
    name: str
    dosage: str
    time: str

class MedicationResponse(MedicationCreate):
    id: int
    class Config:
        from_attributes = True

class SymptomLogCreate(BaseModel):
    energy_level: int
    symptoms: str

class SymptomLogResponse(SymptomLogCreate):
    id: int
    timestamp: datetime.datetime
    class Config:
        from_attributes = True

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

# --- App Initialization ---
app = FastAPI(title="Pill Pal API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- Endpoints ---

# Medication Management
@app.get("/medications", response_model=List[MedicationResponse])
def read_medications(db: Session = Depends(get_db)):
    return db.query(Medication).all()

@app.post("/medications", response_model=MedicationResponse)
def create_medication(med: MedicationCreate, db: Session = Depends(get_db)):
    db_med = Medication(**med.model_dump())
    db.add(db_med)
    db.commit()
    db.refresh(db_med)
    return db_med

@app.delete("/medications/{med_id}")
def delete_medication(med_id: int, db: Session = Depends(get_db)):
    med = db.query(Medication).filter(Medication.id == med_id).first()
    if not med:
        raise HTTPException(status_code=404, detail="Medication not found")
    db.delete(med)
    db.commit()
    return {"message": "Deleted successfully"}

# Symptom Logging
@app.get("/logs", response_model=List[SymptomLogResponse])
def read_logs(db: Session = Depends(get_db)):
    return db.query(SymptomLog).order_by(SymptomLog.timestamp.desc()).all()

@app.post("/logs", response_model=SymptomLogResponse)
def create_log(log: SymptomLogCreate, db: Session = Depends(get_db)):
    db_log = SymptomLog(**log.model_dump())
    db.add(db_log)
    db.commit()
    db.refresh(db_log)
    return db_log

# AI Chat Proxy
@app.post("/chat", response_model=ChatResponse)
async def chat_with_ai(request: ChatRequest):
    try:
        # We prepend a system prompt to ensure the AI knows its role and the medical disclaimer
        system_prompt = (
            "You are Pill Pal, a helpful health assistant. "
            "You specialize in vitamin Å deficiency and general health advice. "
            "ALWAYS start or end your response with a disclaimer that you are an AI and "
            "the user should consult a doctor for professional medical advice. "
            "Please respond in Swedish."
        )
        full_prompt = f"{system_prompt}\n\nUser: {request.message}"
        response = model.generate_content(full_prompt)
        return ChatResponse(response=response.text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Error: {str(e)}")

@app.get("/")
def read_root():
    return {"status": "Pill Pal Backend is running"}
