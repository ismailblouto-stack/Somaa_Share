
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { VideoIcon } from './icons';
import type { Video } from '../types';

interface VideoListProps {
  videos: Video[];
  onSelectVideo: (video: Video) => void;
}

const formatBytes = (bytes: number, decimals = 2) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

export const VideoList: React.FC<VideoListProps> = ({ videos, onSelectVideo }) => {
  const { t } = useLanguage();

  if (videos.length === 0) {
    return (
      <div className="text-center py-16 bg-gray-800 border border-gray-700 rounded-lg">
        <VideoIcon className="w-16 h-16 mx-auto text-gray-500 mb-4" />
        <h3 className="text-xl font-semibold">{t('noVideos')}</h3>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">{t('yourVideos')}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {videos.map(video => (
          <div
            key={video.id}
            onClick={() => onSelectVideo(video)}
            className="bg-gray-800 rounded-lg overflow-hidden shadow-lg cursor-pointer transform hover:-translate-y-1 transition-transform duration-300 group"
          >
            <div className="bg-black aspect-video flex items-center justify-center">
              <VideoIcon className="w-16 h-16 text-gray-600 group-hover:text-primary-400 transition-colors" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold truncate group-hover:text-primary-300">{video.name}</h3>
              <p className="text-sm text-gray-400 mt-1">{`${t('fileSize')}: ${formatBytes(video.size)}`}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
