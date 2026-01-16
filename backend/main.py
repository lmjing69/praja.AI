from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
import os

try:
    from transformers import pipeline
    MODELS_AVAILABLE = True
except ImportError:
    MODELS_AVAILABLE = False
    print("⚠️ Transformers not found. Running in Light Mode (Mock AI).")

# Initialize FastAPI
app = FastAPI(title="Praja.AI Intelligence Engine")

# Add CORS Middleware to allow requests from Frontend (localhost:5173)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For Hackathon, allow all. In prod, specify ["http://localhost:5173"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Model
class GrievanceRequest(BaseModel):
    description: str

class AnalysisResponse(BaseModel):
    category: str
    sentiment: str
    priority: str
    score: float

# Load AI Models (Cached)
# Using smaller models for the prototype to ensure speed
print("Loading AI Models... (This may take a moment)")
try:
    sentiment_classifier = pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")
    # For zero-shot, we keep the one from legacy or a lighter one
    zero_shot_classifier = pipeline("zero-shot-classification", model="facebook/bart-large-mnli") 
except Exception as e:
    print(f"Error loading models: {e}")
    # Fallback/Mock for environments where download fails
    sentiment_classifier = None
    zero_shot_classifier = None

CATEGORIES = [
    "Water Supply",
    "Electricity",
    "Road & Infrastructure",
    "Healthcare",
    "Law and Order",
    "Corruption",
    "Sanitation",
    "Education"
]

@app.get("/")
def health_check():
    return {"status": "active", "service": "Praja.AI Intelligence"}

@app.post("/analyze", response_model=AnalysisResponse)
def analyze_grievance(request: GrievanceRequest):
    text = request.description
    
    if not text:
        raise HTTPException(status_code=400, detail="Description is required")

    # Mock logic if models failed to load (Safety net for Hackathon)
    if not MODELS_AVAILABLE:
        print("⚠️ Using Simulation Mode due to model load failure")
        return AnalysisResponse(
            category="General",
            sentiment="NEGATIVE",
            priority="Medium",
            score=0.9
        )

    # 1. Sentiment Analysis
    try:
        if not sentiment_classifier or not zero_shot_classifier:
             raise ValueError("Models not loaded")

        sentiment_result = sentiment_classifier(text)[0]
        sentiment_label = sentiment_result["label"]
        sentiment_score = sentiment_result["score"]

        # 2. Category Classification
        cat_result = zero_shot_classifier(text, CATEGORIES)
        category = cat_result["labels"][0]
    except Exception as e:
        print(f"AI Inference failed: {e}. Falling back to mock.")
        return AnalysisResponse(
            category="Infrastructure",
            sentiment="NEGATIVE",
            priority="Low",
            score=0.8
        )

    # 3. Dynamic Priority Logic
    # Complex logic: If negative sentiment is high AND it's about critical infra -> Critical
    priority = "Low"
    
    is_high_negative = sentiment_label == "NEGATIVE" and sentiment_score > 0.85
    is_critical_cat = category in ["Water Supply", "Healthcare", "Law and Order", "Electricity"]
    
    if is_high_negative and is_critical_cat:
        priority = "Critical"
    elif sentiment_label == "NEGATIVE":
        priority = "Medium"
    else:
        priority = "Low"

    return AnalysisResponse(
        category=category,
        sentiment=sentiment_label,
        priority=priority,
        score=sentiment_score
    )

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
