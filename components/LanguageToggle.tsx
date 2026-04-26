'use client';

import { useState, useEffect } from 'react';

export default function LanguageToggle() {
  const [language, setLanguage] = useState<'en' | 'bm'>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem('language') as 'en' | 'bm' | null;
    if (stored) setLanguage(stored);
  }, []);

  const handleLanguageChange = (lang: 'en' | 'bm') => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
    window.location.reload();
  };

  if (!mounted) return null;

  return (
    <div className="flex gap-2">
      <button
        onClick={() => handleLanguageChange('en')}
        className={`px-3 py-2 rounded transition ${
          language === 'en'
            ? 'bg-primary text-white'
            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
        }`}
      >
        English
      </button>
      <button
        onClick={() => handleLanguageChange('bm')}
        className={`px-3 py-2 rounded transition ${
          language === 'bm'
            ? 'bg-primary text-white'
            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
        }`}
      >
        Bahasa
      </button>
    </div>
  );
}
