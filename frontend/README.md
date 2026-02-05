# Fake News Detection Frontend

Modern React frontend for the Fake News Detection System.

## Features

- **Article Input Form**: Easy submission of news articles for analysis
- **Real-time Predictions**: Instant fake news detection results
- **Confidence Score**: Visual representation of prediction confidence
- **Prediction History**: Track all previous predictions
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Built with Tailwind CSS

## Setup

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file in the frontend directory:
```
REACT_APP_API_URL=http://localhost:8000
```

3. Start development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── NewsForm.js          # Article submission form
│   ├── PredictionResult.js  # Result display component
│   └── PredictionHistory.js # History viewer component
├── services/
│   └── api.js               # API client
├── App.js                   # Main app component
├── index.js                 # Entry point
├── index.css                # Global styles
└── public/
    └── index.html           # HTML template
```

## Available Components

### NewsForm
Allows users to input article details:
- Title (required)
- Content (required)
- Author (optional)
- Source (optional)

### PredictionResult
Displays the prediction results:
- Real/Fake status
- Confidence percentage
- Analysis reason
- Visual progress bar

### PredictionHistory
Shows all previous predictions in a table format with:
- Article title
- Prediction (Real/Fake)
- Confidence score
- Date and time

## API Integration

The frontend connects to the backend API at `/api`:
- `POST /api/predict/` - Make a prediction
- `GET /api/predict/health` - Check API health
- `GET /api/history/` - Get prediction history
- `DELETE /api/history/clear` - Clear history

## Styling

Uses Tailwind CSS for responsive, modern design with:
- Utility-first CSS framework
- Responsive grid and flexbox layouts
- Custom color scheme for fake news alerts
- Smooth transitions and hover effects

## Environment Variables

Create a `.env` file:

```
REACT_APP_API_URL=http://localhost:8000
```

## Building for Production

```bash
npm run build
```

Creates an optimized production build in the `build/` directory.

## Future Enhancements

- [ ] User authentication
- [ ] Save predictions to database
- [ ] Advanced search and filtering
- [ ] Analytics dashboard
- [ ] Dark mode
- [ ] Multi-language support
