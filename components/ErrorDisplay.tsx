
import React from 'react';
import { AlertTriangleIcon } from './icons/AlertTriangleIcon';

interface ErrorDisplayProps {
  message: string;
  onRetry: () => void;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message, onRetry }) => {
  return (
    <div className="w-full max-w-lg text-center bg-red-900/50 border-2 border-red-500 p-8 rounded-2xl animate-fade-in">
        <div className="flex justify-center mb-4">
            <AlertTriangleIcon />
        </div>
        <h2 className="text-2xl font-bold text-red-300 mb-2">An Error Occurred</h2>
        <p className="text-red-200 mb-6">{message}</p>
        <button
          onClick={onRetry}
          className="px-8 py-3 bg-red-600 text-white font-semibold rounded-lg shadow-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
        >
          Try Again
        </button>
    </div>
  );
};

export default ErrorDisplay;
