import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { Language, User } from '../types';
// FIX: Import `VideoIcon` to resolve reference error.
import { VideoIcon } from './icons';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
}

const LanguageSwitcher: React.FC = () => {
    const { language, setLanguage } = useLanguage();
    const languages: { code: Language; name: string }[] = [
        { code: 'en', name: 'EN' },
        { code: 'ar', name: 'AR' },
        { code: 'fr', name: 'FR' },
        { code: 'ru', name: 'RU' },
    ];

    return (
        <div className="flex items-center bg-gray-700 rounded-full p-1">
            {languages.map(lang => (
                <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors duration-300 ${
                        language === lang.code ? 'bg-primary-500 text-white' : 'text-gray-300 hover:bg-gray-600'
                    }`}
                >
                    {lang.name}
                </button>
            ))}
        </div>
    );
};

export const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  const { t } = useLanguage();

  return (
    <header className="bg-gray-800/50 backdrop-blur-sm shadow-lg p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <VideoIcon className="w-8 h-8 text-primary-400"/>
            <h1 className="text-2xl font-bold text-white">{t('siteName')}</h1>
        </div>
        <div className="flex items-center space-x-4 rtl:space-x-reverse">
          <LanguageSwitcher />
          {user && (
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
              <button
                onClick={onLogout}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
              >
                {t('logout')}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
