# Fake News Detection System - Setup Guide

## Quick Start

### Backend Setup (FastAPI)

1. **Open terminal in the backend folder:**
```bash
cd backend
```

2. **Create virtual environment:**
```bash
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/Mac
```

3. **Install dependencies:**
```bash
pip install -r requirements.txt
```

4. **Train the ML model (Optional - creates sample model):**
```bash
cd ml_models
python train_model.py
```

5. **Run the server:**
```bash
python run.py
```

The backend will be available at: `http://localhost:8000`

API Documentation available at: `http://localhost:8000/docs`

### Frontend Setup (React)

1. **Open terminal in the frontend folder:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env file:**
```
REACT_APP_API_URL=http://localhost:8000
```

4. **Start development server:**
```bash
npm start
```

The frontend will open at: `http://localhost:3000`

## Project Overview

### Backend Stack
- **Framework**: FastAPI
- **ML Libraries**: scikit-learn, pandas, nltk
- **Server**: Uvicorn
- **Port**: 8000

### Frontend Stack
- **Framework**: React 18
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Port**: 3000

## Key Features

✅ Machine Learning-based fake news detection
✅ REST API with automatic documentation
✅ Modern React UI with Tailwind CSS
✅ Prediction history tracking
✅ Confidence scoring
✅ Real-time analysis

## API Endpoints

### Prediction
```
POST /api/predict/
{
  "title": "Article Title",
  "content": "Article content...",
  "author": "Author Name",
  "source": "News Source"
}
```

### Health Check
```
GET /api/predict/health
```

### History
```
GET /api/history/
POST /api/history/add
DELETE /api/history/clear
```

## File Structure

```
FakeNewsDetectionSystem/
├── backend/
│   ├── app/
│   │   ├── models/
│   │   │   └── schemas.py
│   │   ├── routes/
│   │   │   ├── predict.py
│   │   │   └── history.py
│   │   └── main.py
│   ├── ml_models/
│   │   ├── train_model.py
│   │   └── README.md
│   ├── requirements.txt
│   └── run.py
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── NewsForm.js
│   │   │   ├── PredictionResult.js
│   │   │   └── PredictionHistory.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── README.md
└── README.md
```

## Troubleshooting

### Backend Issues
- **Port 8000 in use**: Change port in `run.py`
- **Module not found**: Ensure all packages are installed with `pip install -r requirements.txt`
- **Model not found**: Run the training script in `ml_models/train_model.py`

### Frontend Issues
- **Port 3000 in use**: Set `PORT=3001 npm start`
- **API connection error**: Check `REACT_APP_API_URL` in `.env`
- **CORS errors**: Ensure backend is running and CORS is configured

## Next Steps

1. Train your own ML model with real fake news dataset
2. Integrate with news APIs for automatic article fetching
3. Add user authentication
4. Deploy to production servers
5. Create admin dashboard for model management
