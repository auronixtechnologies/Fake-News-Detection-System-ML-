from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import predict, history

app = FastAPI(
    title="Fake News Detection API",
    description="API for detecting fake news using Machine Learning",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(predict.router)
app.include_router(history.router)

@app.get("/")
async def root():
    """Welcome endpoint."""
    return {
        "message": "Welcome to Fake News Detection API",
        "docs": "/docs",
        "version": "1.0.0"
    }

@app.get("/api/info")
async def api_info():
    """Get API information."""
    return {
        "name": "Fake News Detection System",
        "version": "1.0.0",
        "endpoints": {
            "predict": "/api/predict/",
            "health": "/api/predict/health",
            "history": "/api/history/",
        }
    }
