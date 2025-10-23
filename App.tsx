
import React, { useState } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { VideoPlayer } from './components/VideoPlayer';
import type { User, Video } from './types';

const App: React.FC = () => {
  // In a real app, user and videos would come from a backend and a proper auth context
  const [user, setUser] = useState<User | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const handleLogin = () => {
    // Mock user login
    setUser({
      name: 'Ismail Ferfar',
      email: 'ismail.ferfar@example.com',
      avatar: 'https://picsum.photos/seed/ismail/100/100',
    });
  };

  const handleLogout = () => {
    setUser(null);
    setVideos([]);
    setSelectedVideo(null);
  };

  const handleUploadSuccess = (video: Video) => {
    setVideos(prevVideos => [video, ...prevVideos]);
  };

  const handleSelectVideo = (video: Video) => {
    setSelectedVideo(video);
  };

  const handleBackToDashboard = () => {
    setSelectedVideo(null);
  };

  const renderContent = () => {
    if (!user) {
      return <Login onLogin={handleLogin} />;
    }
    if (selectedVideo) {
      return <VideoPlayer video={selectedVideo} onBack={handleBackToDashboard} />;
    }
    return <Dashboard videos={videos} onUploadSuccess={handleUploadSuccess} onSelectVideo={handleSelectVideo} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      <Header user={user} onLogout={handleLogout} />
      <div className="flex-grow">
        {renderContent()}
      </div>
      <Footer />
    </div>
  );
};

const WrappedApp: React.FC = () => (
    <LanguageProvider>
        <App />
    </LanguageProvider>
);

export default WrappedApp;
