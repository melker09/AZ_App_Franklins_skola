from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class MedicationBase(BaseModel):
    name: str = Field(..., example="Vitamin Å")
    dosage: str = Field(..., example="500mg")
    time: str = Field(..., example="08:00", description="Time in HH:mm format")
    instructions: Optional[str] = Field(None, example="Ta med vatten")

class MedicationCreate(MedicationBase):
    pass

class Medication(MedicationBase):
    id: int

    class Config:
        from_attributes = True

class SymptomLogBase(BaseModel):
    energy_level: int = Field(..., ge=1, le=5, description="Energinivå 1-5")
    symptoms: str = Field(..., example="Huvudvärk, trötthet")

class SymptomLogCreate(SymptomLogBase):
    pass

class SymptomLog(SymptomLogBase):
    id: int
    timestamp: datetime

    class Config:
        from_attributes = True

class ChatQuery(BaseModel):
    message: str

class ChatResponse(BaseModel):
    reply: str
