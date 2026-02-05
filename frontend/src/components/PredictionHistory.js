import React, { useEffect, useState } from 'react';
import { getHistory, clearHistory } from '../services/api';

const PredictionHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setLoading(true);
    try {
      const response = await getHistory();
      setHistory(response.data);
    } catch (err) {
      console.error('Error loading history:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = async () => {
    if (window.confirm('Are you sure you want to clear all prediction history?')) {
      try {
        await clearHistory();
        setHistory([]);
      } catch (err) {
        console.error('Error clearing history:', err);
      }
    }
  };

  if (loading) {
    return <div className="text-center text-gray-500">Loading history...</div>;
  }

  if (history.length === 0) {
    return (
      <div className="bg-gray-100 rounded-lg p-6 text-center text-gray-500">
        <p>No prediction history yet. Check some news articles to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Prediction History</h2>
        <button
          onClick={handleClearHistory}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Clear History
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2 px-4">Title</th>
              <th className="text-left py-2 px-4">Prediction</th>
              <th className="text-left py-2 px-4">Confidence</th>
              <th className="text-left py-2 px-4">Date</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-4 max-w-xs truncate">{item.title}</td>
                <td className="py-2 px-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    item.prediction ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {item.prediction ? 'FAKE' : 'REAL'}
                  </span>
                </td>
                <td className="py-2 px-4">{(item.confidence * 100).toFixed(2)}%</td>
                <td className="py-2 px-4 text-sm text-gray-500">{item.created_at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-sm text-gray-500">
        Total records: {history.length}
      </div>
    </div>
  );
};

export default PredictionHistory;
