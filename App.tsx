
import React, { useState, useCallback, useEffect } from 'react';
import { AppState } from './types';
import type { UploadedImage } from './types';
import { VIDEO_GENERATION_MESSAGES, IMAGE_ENHANCE_PROMPT, VIDEO_GENERATE_PROMPT } from './constants';
import { enhanceImage, generateVideo } from './services/geminiService';
import Header from './components/Header';
import Footer from './components/Footer';
import FileUpload from './components/FileUpload';
import ImageComparison from './components/ImageComparison';
import VideoPlayer from './components/VideoPlayer';
import LoadingIndicator from './components/LoadingIndicator';
import ErrorDisplay from './components/ErrorDisplay';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INITIAL);
  const [originalImage, setOriginalImage] = useState<UploadedImage | null>(null);
  const [enhancedImage, setEnhancedImage] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fix: Use `ReturnType<typeof setInterval>` for the interval ID type, as `NodeJS.Timeout` is not available in the browser.
    let interval: ReturnType<typeof setInterval>;
    if (appState === AppState.GENERATING_VIDEO) {
      let messageIndex = 0;
      setLoadingMessage(VIDEO_GENERATION_MESSAGES[messageIndex]);
      interval = setInterval(() => {
        messageIndex = (messageIndex + 1) % VIDEO_GENERATION_MESSAGES.length;
        setLoadingMessage(VIDEO_GENERATION_MESSAGES[messageIndex]);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [appState]);

  const handleImageUpload = useCallback(async (file: File) => {
    setError(null);
    setAppState(AppState.ENHANCING_IMAGE);
    setLoadingMessage('Enhancing your photo with AI...');
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      const uploadedImage = {
        base64: base64Data,
        mimeType: file.type,
        url: URL.createObjectURL(file),
      };
      setOriginalImage(uploadedImage);

      try {
        const result = await enhanceImage(uploadedImage.base64, uploadedImage.mimeType, IMAGE_ENHANCE_PROMPT);
        setEnhancedImage(result);
        setAppState(AppState.REVIEWING_IMAGE);
      } catch (err) {
        console.error(err);
        setError('Failed to enhance the image. Please try another photo.');
        setAppState(AppState.INITIAL);
      }
    };
    reader.readAsDataURL(file);
  }, []);

  const handleGenerateVideo = useCallback(async () => {
    if (!enhancedImage || !originalImage) return;
    
    setError(null);
    setAppState(AppState.GENERATING_VIDEO);
    
    // Convert data URL to base64
    const base64Data = enhancedImage.split(',')[1];

    try {
      const url = await generateVideo(base64Data, originalImage.mimeType, VIDEO_GENERATE_PROMPT);
      setVideoUrl(url);
      setAppState(AppState.VIDEO_COMPLETE);
    } catch (err) {
      console.error(err);
      setError('Failed to generate the video. Please try again.');
      setAppState(AppState.REVIEWING_IMAGE);
    }
  }, [enhancedImage, originalImage]);

  const handleStartOver = useCallback(() => {
    setAppState(AppState.INITIAL);
    setOriginalImage(null);
    setEnhancedImage(null);
    setVideoUrl(null);
    setError(null);
    setLoadingMessage('');
  }, []);

  const renderContent = () => {
    if (error) {
      return <ErrorDisplay message={error} onRetry={handleStartOver} />;
    }

    switch (appState) {
      case AppState.INITIAL:
        return <FileUpload onImageUpload={handleImageUpload} />;
      case AppState.ENHANCING_IMAGE:
      case AppState.GENERATING_VIDEO:
        return <LoadingIndicator message={loadingMessage} />;
      case AppState.REVIEWING_IMAGE:
        if (originalImage && enhancedImage) {
          return (
            <ImageComparison
              originalImage={originalImage.url}
              enhancedImage={enhancedImage}
              onConfirm={handleGenerateVideo}
              onStartOver={handleStartOver}
            />
          );
        }
        return null;
      case AppState.VIDEO_COMPLETE:
        if (videoUrl) {
          return <VideoPlayer videoUrl={videoUrl} onStartOver={handleStartOver} />;
        }
        return null;
      default:
        return <FileUpload onImageUpload={handleImageUpload} />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-background text-white flex flex-col items-center justify-between p-4 sm:p-6 font-sans">
      <Header />
      <main className="flex-grow flex items-center justify-center w-full max-w-6xl my-8">
        <div className="w-full h-full flex items-center justify-center">
          {renderContent()}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
