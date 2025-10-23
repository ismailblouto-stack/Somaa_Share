
import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { Video } from '../types';
import { BackIcon, LinkIcon, FacebookIcon } from './icons';

interface VideoPlayerProps {
  video: Video;
  onBack: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ video, onBack }) => {
  const { t } = useLanguage();
  const [showCopyNotification, setShowCopyNotification] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowCopyNotification(true);
    setTimeout(() => setShowCopyNotification(false), 2000);
  };

  const handleShareFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="container mx-auto p-4 animate-fade-in">
        {showCopyNotification && (
            <div className="fixed top-20 right-4 bg-green-500 text-white py-2 px-4 rounded-lg shadow-lg z-50 animate-fade-in-down">
                {t('linkCopied')}
            </div>
        )}
      <button onClick={onBack} className="flex items-center space-x-2 rtl:space-x-reverse mb-6 text-gray-300 hover:text-white transition-colors duration-300">
        <BackIcon className="w-6 h-6"/>
        <span>{t('backToDashboard')}</span>
      </button>

      <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden shadow-2xl">
        <div className="bg-black aspect-video">
            <video src={video.url} controls autoPlay className="w-full h-full"></video>
        </div>
        <div className="p-6">
            <h2 className="text-3xl font-bold mb-4">{video.name}</h2>
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 rtl:sm:space-x-reverse">
                <h3 className="text-lg font-semibold">{t('share')}:</h3>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <button onClick={handleCopyLink} className="flex items-center space-x-2 rtl:space-x-reverse bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
                        <LinkIcon className="w-5 h-5"/>
                        <span>{t('copyLink')}</span>
                    </button>
                    <button onClick={handleShareFacebook} className="flex items-center space-x-2 rtl:space-x-reverse bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
                        <FacebookIcon className="w-5 h-5"/>
                        <span>{t('shareOnFacebook')}</span>
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
