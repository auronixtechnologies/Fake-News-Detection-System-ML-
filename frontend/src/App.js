import React, { useState } from 'react';
import NewsForm from './components/NewsForm';
import PredictionResult from './components/PredictionResult';
import PredictionHistory from './components/PredictionHistory';
import './index.css';

function App() {
  const [currentPrediction, setCurrentPrediction] = useState(null);
  const [activeTab, setActiveTab] = useState('check');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-blue-600">
            🔍 Fake News Detection System
          </h1>
          <p className="text-gray-600 mt-2">
            Using Machine Learning to identify fake news articles
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b">
          <button
            onClick={() => setActiveTab('check')}
            className={`px-6 py-3 font-medium border-b-2 transition ${
              activeTab === 'check'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Check News
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-6 py-3 font-medium border-b-2 transition ${
              activeTab === 'history'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            History
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'check' ? (
          <div>
            <NewsForm onPrediction={setCurrentPrediction} />
            {currentPrediction && (
              <PredictionResult prediction={currentPrediction} />
            )}
          </div>
        ) : (
          <PredictionHistory />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white mt-12 border-t">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-gray-600">
          <p>Fake News Detection System v1.0.0 | College Project</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
