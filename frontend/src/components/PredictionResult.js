import React from 'react';

const PredictionResult = ({ prediction }) => {
  if (!prediction) return null;

  const { is_fake, confidence, reason, title } = prediction;
  const confidencePercent = (confidence * 100).toFixed(2);

  return (
    <div className={`rounded-lg shadow-md p-6 mb-6 ${is_fake ? 'bg-red-50 border-l-4 border-red-500' : 'bg-green-50 border-l-4 border-green-500'}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-2">{title}</h3>
          
          <div className="flex items-center gap-3 mb-4">
            <span className={`text-lg font-bold ${is_fake ? 'text-red-600' : 'text-green-600'}`}>
              {is_fake ? '⚠️ LIKELY FAKE' : '✓ LIKELY REAL'}
            </span>
          </div>

          <div className="mb-4">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Confidence</span>
              <span className="text-sm font-medium">{confidencePercent}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${is_fake ? 'bg-red-500' : 'bg-green-500'}`}
                style={{ width: `${confidencePercent}%` }}
              />
            </div>
          </div>

          <p className="text-gray-700">{reason}</p>
        </div>
      </div>
    </div>
  );
};

export default PredictionResult;
