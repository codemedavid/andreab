
import React from 'react';

interface ImageComparisonProps {
  originalImage: string;
  enhancedImage: string;
  onConfirm: () => void;
  onStartOver: () => void;
}

const ImageComparison: React.FC<ImageComparisonProps> = ({ originalImage, enhancedImage, onConfirm, onStartOver }) => {
  return (
    <div className="w-full max-w-5xl text-center animate-fade-in">
      <h2 className="text-3xl font-bold mb-8">Review Your Enhanced Photo</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div className="flex flex-col items-center">
          <h3 className="text-xl font-semibold text-gray-300 mb-4">Original</h3>
          <img src={originalImage} alt="Original" className="rounded-2xl shadow-lg w-full h-auto object-cover aspect-square" />
        </div>
        <div className="flex flex-col items-center">
          <h3 className="text-xl font-semibold text-brand-light mb-4">AI Enhanced</h3>
          <img src={enhancedImage} alt="Enhanced" className="rounded-2xl shadow-lg w-full h-auto object-cover aspect-square" />
        </div>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={onConfirm}
          className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold text-lg rounded-lg shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-light transition-transform duration-200"
        >
          Looks Great! Create Video
        </button>
        <button
          onClick={onStartOver}
          className="w-full sm:w-auto px-10 py-4 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
        >
          Start Over
        </button>
      </div>
    </div>
  );
};

export default ImageComparison;
