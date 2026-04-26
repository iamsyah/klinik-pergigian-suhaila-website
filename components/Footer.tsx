'use client';

import { useState, useEffect } from 'react';
import en from '@/content/en.json';
import bm from '@/content/bm.json';

const translations = { en, bm };

export default function Footer() {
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

  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">🦷 Klinik Pergigian Suhaila</h3>
            <p className="text-gray-400">
              Professional dental services in Denai Alam, providing quality care for the whole family.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-white transition">Home</a></li>
              <li><a href="/about" className="hover:text-white transition">About</a></li>
              <li><a href="/services" className="hover:text-white transition">Services</a></li>
              <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-gray-400 mb-2">📍 Denai Alam, Selangor</p>
            <p className="text-gray-400 mb-2">📞 (Your Phone Number)</p>
            <p className="text-gray-400">📧 info@klinikpergigian.com</p>
          </div>
        </div>

        <hr className="border-gray-700 my-8" />
        
        <div className="text-center text-gray-400">
          <p>&copy; 2026 Klinik Pergigian Suhaila. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
