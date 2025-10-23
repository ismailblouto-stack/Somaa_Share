
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer className="bg-gray-800 text-gray-400 p-4 mt-auto">
      <div className="container mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} {t('siteName')}. All rights reserved.</p>
        <p>{t('designedBy')}</p>
      </div>
    </footer>
  );
};
