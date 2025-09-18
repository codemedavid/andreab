
import React from 'react';

interface LoadingIndicatorProps {
  message: string;
}

const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 animate-fade-in">
       <div className="w-24 h-24 border-8 border-dashed rounded-full animate-spin border-brand-primary"></div>
       <p className="mt-8 text-xl font-semibold text-gray-200 transition-all duration-500">
        {message}
       </p>
    </div>
  );
};

export default LoadingIndicator;
