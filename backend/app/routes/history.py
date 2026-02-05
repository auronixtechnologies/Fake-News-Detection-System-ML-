from fastapi import APIRouter
from typing import List
from app.models.schemas import HistoryRecord

router = APIRouter(prefix="/api/history", tags=["history"])

# In-memory storage (replace with database in production)
predictions_history = []

@router.get("/", response_model=List[HistoryRecord])
async def get_history():
    """Get all prediction history."""
    return predictions_history

@router.post("/add")
async def add_to_history(record: HistoryRecord):
    """Add a prediction to history."""
    predictions_history.append(record)
    return {"message": "Added to history", "total_records": len(predictions_history)}

@router.delete("/clear")
async def clear_history():
    """Clear all prediction history."""
    global predictions_history
    predictions_history = []
    return {"message": "History cleared"}
