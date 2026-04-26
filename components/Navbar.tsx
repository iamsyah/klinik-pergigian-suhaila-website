'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import LanguageToggle from './LanguageToggle';
import en from '@/content/en.json';
import bm from '@/content/bm.json';

const translations = { en, bm };

export default function Navbar() {
  const [language, setLanguage] = useState<'en' | 'bm'>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem('language') as 'en' | 'bm' | null;
    if (stored) setLanguage(stored);
    
    const handleStorageChange = () => {
      const updated = localStorage.getItem('language') as 'en' | 'bm' | null;
      if (updated) setLanguage(updated);
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  if (!mounted) return null;

  const t = translations[language];
  const navItems = t.nav;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-primary">
            🦷 Klinik Pergigian Suhaila
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex gap-8">
            <Link href="/" className="text-gray-700 hover:text-primary transition">
              {navItems.home}
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-primary transition">
              {navItems.about}
            </Link>
            <Link href="/services" className="text-gray-700 hover:text-primary transition">
              {navItems.services}
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-primary transition">
              {navItems.contact}
            </Link>
            <Link href="/careers" className="text-gray-700 hover:text-primary transition">
              {navItems.careers}
            </Link>
          </div>

          {/* Language Toggle */}
          <LanguageToggle />
        </div>
      </div>
    </nav>
  );
}
