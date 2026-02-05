from pydantic import BaseModel
from typing import Optional

class NewsArticle(BaseModel):
    title: str
    content: str
    author: Optional[str] = None
    source: Optional[str] = None

class PredictionResponse(BaseModel):
    is_fake: bool
    confidence: float
    reason: str

class HistoryRecord(BaseModel):
    id: int
    title: str
    content: str
    prediction: bool
    confidence: float
    created_at: str
