
import React, { useCallback, useRef, useState } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface FileUploadProps {
  onImageUpload: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onImageUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragEvents = useCallback((e: React.DragEvent<HTMLDivElement>, dragging: boolean) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(dragging);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    handleDragEvents(e, false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
    }
  }, [onImageUpload, handleDragEvents]);
  
  return (
    <div className="w-full max-w-2xl text-center animate-fade-in">
        <div
            onClick={handleClick}
            onDragEnter={(e) => handleDragEvents(e, true)}
            onDragLeave={(e) => handleDragEvents(e, false)}
            onDragOver={(e) => handleDragEvents(e, true)}
            onDrop={handleDrop}
            className={`relative w-full p-8 sm:p-12 border-4 border-dashed rounded-3xl cursor-pointer transition-all duration-300 ease-in-out
            ${isDragging ? 'border-brand-primary bg-brand-dark/50 scale-105' : 'border-gray-600 hover:border-brand-secondary hover:bg-gray-800/30'}`}
        >
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/png, image/jpeg, image/webp"
            />
            <div className="flex flex-col items-center justify-center space-y-6">
                <div className={`transition-transform duration-300 ${isDragging ? 'scale-110' : ''}`}>
                  <UploadIcon />
                </div>
                <h2 className="text-2xl font-bold text-white">Drag & Drop your photo here</h2>
                <p className="text-gray-400">or</p>
                <button
                    type="button"
                    className="px-8 py-3 bg-brand-primary text-white font-semibold rounded-lg shadow-lg hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-light transition-transform duration-200 ease-in-out hover:scale-105"
                >
                    Browse Files
                </button>
                <p className="text-sm text-gray-500 mt-4">Supports: PNG, JPG, WEBP</p>
            </div>
        </div>
    </div>
  );
};

export default FileUpload;
