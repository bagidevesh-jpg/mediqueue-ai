from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .models import AnalyzeRequest, AnalyzeResponse
from .ai_engine import analyze_patient

app = FastAPI(
    title="MediQueue AI Triage API",
    description="Rule-based symptom analysis and department recommendation for hospital triage.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/analyze", response_model=AnalyzeResponse)
def analyze(request: AnalyzeRequest):
    return analyze_patient(request)

@app.get("/")
def root():
    return {"message": "MediQueue AI backend is running."}