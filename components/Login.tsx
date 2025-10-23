
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { GoogleIcon, VideoIcon } from './icons';

interface LoginProps {
  onLogin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const { t } = useLanguage();

  return (
    <div className="flex-grow flex flex-col items-center justify-center p-4">
        <div className="bg-gray-800 border border-gray-700 shadow-2xl rounded-2xl p-8 md:p-12 text-center max-w-md w-full animate-fade-in-up">
            <div className="flex justify-center mb-6">
                <VideoIcon className="w-16 h-16 text-primary-400"/>
            </div>
            <h1 className="text-4xl font-bold mb-2 text-white">{t('siteName')}</h1>
            <p className="text-gray-400 mb-8">{t('siteDescription')}</p>
            <button
                onClick={onLogin}
                className="w-full bg-white text-gray-700 font-semibold py-3 px-4 rounded-lg flex items-center justify-center space-x-3 rtl:space-x-reverse hover:bg-gray-200 transition-all duration-300 transform hover:scale-105"
            >
                <GoogleIcon className="w-6 h-6" />
                <span>{t('loginWithGmail')}</span>
            </button>
        </div>
    </div>
  );
};
