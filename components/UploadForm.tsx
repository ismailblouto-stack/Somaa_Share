
import React, { useState, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { UploadIcon } from './icons';
import type { Video } from '../types';

interface UploadFormProps {
  onUploadSuccess: (video: Video) => void;
}

export const UploadForm: React.FC<UploadFormProps> = ({ onUploadSuccess }) => {
  const { t } = useLanguage();
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'video/mp4') {
      setFileName(file.name);
      setIsUploading(true);
      setProgress(0);

      // Simulate upload progress
      const fileSize = file.size;
      const duration = Math.max(2000, fileSize / 500000); // at least 2s
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            onUploadSuccess({
              id: new Date().toISOString(),
              name: file.name,
              url: URL.createObjectURL(file),
              size: file.size,
            });
            setFileName('');
            return 100;
          }
          return prev + 5;
        });
      }, duration / 20);
    } else {
      alert("Please select an MP4 file.");
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 mb-8">
      <h2 className="text-2xl font-semibold mb-4">{t('uploadVideo')}</h2>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="video/mp4"
        disabled={isUploading}
      />
      <button
        onClick={handleButtonClick}
        disabled={isUploading}
        className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center space-x-2 rtl:space-x-reverse disabled:bg-primary-800 disabled:cursor-not-allowed transition-colors duration-300"
      >
        <UploadIcon className="w-6 h-6" />
        <span>{t('selectVideoFile')}</span>
      </button>

      {isUploading && (
        <div className="mt-4">
          <p className="text-sm text-gray-300 mb-2 truncate">{fileName}</p>
          <div className="w-full bg-gray-700 rounded-full h-2.5">
            <div
              className="bg-primary-500 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-center text-sm mt-2">{t('uploading')} {progress}%</p>
        </div>
      )}
    </div>
  );
};
