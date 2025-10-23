
import React from 'react';
import { UploadForm } from './UploadForm';
import { VideoList } from './VideoList';
import type { Video } from '../types';

interface DashboardProps {
  videos: Video[];
  onUploadSuccess: (video: Video) => void;
  onSelectVideo: (video: Video) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ videos, onUploadSuccess, onSelectVideo }) => {
  return (
    <main className="container mx-auto p-4 md:p-8 animate-fade-in">
      <UploadForm onUploadSuccess={onUploadSuccess} />
      <VideoList videos={videos} onSelectVideo={onSelectVideo} />
    </main>
  );
};
