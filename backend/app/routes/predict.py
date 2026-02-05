from fastapi import APIRouter, HTTPException
from app.models.schemas import NewsArticle, PredictionResponse
import pickle
import os

router = APIRouter(prefix="/api/predict", tags=["prediction"])

# Placeholder for ML model loading
pipeline = None

def load_model():
    global pipeline
    model_path = os.path.join("ml_models", "fake_news_pipeline.pkl")
    
    if os.path.exists(model_path):
        try:
            with open(model_path, "rb") as f:
                pipeline = pickle.load(f)
            print("✅ ML pipeline loaded successfully")
        except Exception as e:
            print(f"❌ Error loading model: {e}")
    else:
        print(f"⚠️ Model not found at {model_path}")

@router.on_event("startup")
async def startup_event():
    load_model()

@router.post("/", response_model=PredictionResponse)
async def predict_news(article: NewsArticle):
    """
    Predict whether a news article is fake or real.
    """
    if pipeline is None:
        raise HTTPException(status_code=503, detail="Model not loaded")
    
    try:
        # Combine title and content
        text = f"{article.title} {article.content}"
        
        # Make prediction using the pipeline
        prediction = pipeline.predict([text])[0]
        probabilities = pipeline.predict_proba([text])[0]
        
        is_fake = bool(prediction)
        confidence = float(max(probabilities))
        
        reason = "This article shows signs of potentially false information based on linguistic patterns and content analysis." if is_fake else "This article appears to be from a reliable source based on linguistic analysis and content patterns."
        
        return PredictionResponse(
            is_fake=is_fake,
            confidence=confidence,
            reason=reason
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/health")
async def health_check():
    """Check if the prediction service is ready."""
    return {
        "status": "healthy",
        "model_loaded": pipeline is not None,
        "model_type": "LogisticRegression Pipeline (TF-IDF)"
    }
