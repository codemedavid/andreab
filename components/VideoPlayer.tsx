
import React from 'react';

interface VideoPlayerProps {
  videoUrl: string;
  onStartOver: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUrl, onStartOver }) => {
  return (
    <div className="w-full max-w-3xl text-center animate-fade-in">
      <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-light mb-8">
        Your Stunning Video is Ready!
      </h2>
      <div className="aspect-w-16 aspect-h-9 rounded-2xl overflow-hidden shadow-2xl bg-black mb-8 border-2 border-brand-secondary">
         <video src={videoUrl} controls autoPlay loop muted className="w-full h-full object-contain"></video>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={videoUrl}
          download="ai-generated-video.mp4"
          className="w-full sm:w-auto text-center px-10 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold text-lg rounded-lg shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-400 transition-transform duration-200"
        >
          Download Video
        </a>
         <button
          onClick={onStartOver}
          className="w-full sm:w-auto px-10 py-4 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
        >
          Create Another
        </button>
      </div>
    </div>
  );
};

export default VideoPlayer;
