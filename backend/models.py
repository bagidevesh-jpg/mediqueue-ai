from pydantic import BaseModel
from typing import List, Optional


class AnalyzeRequest(BaseModel):
    language: str
    name: str
    age: int
    gender: str
    occupation: str
    bloodGroup: str
    address: str
    doctorNumber: str
    selectedSymptoms: List[str]
    otherSymptoms: str
    painLevel: int
    duration: str


class AnalyzeResponse(BaseModel):
    riskLevel: str
    recommendedDepartment: str
    explanation: str
    action: str
    priorityStatus: str
    emergencyAlertSent: bool
    treatmentOption: Optional[str] = None
