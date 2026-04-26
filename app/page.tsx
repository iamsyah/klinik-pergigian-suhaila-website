'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import en from '@/content/en.json';
import bm from '@/content/bm.json';

const translations = { en, bm };

export default function Home() {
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

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">{t.home.title}</h1>
          <p className="text-2xl mb-8">{t.home.subtitle}</p>
          <p className="text-lg opacity-90 mb-8">{t.home.description}</p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            {language === 'en' ? 'Book Appointment' : 'Buat Janji Temu'}
          </Link>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">
            {language === 'en' ? 'Our Services' : 'Layanan Kami'}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {['General Dentistry', 'Orthodontics', 'Cosmetic Dentistry'].map((service, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                <h3 className="text-xl font-bold mb-2">{service}</h3>
                <p className="text-gray-600 mb-4">
                  {language === 'en'
                    ? 'Professional care with modern equipment'
                    : 'Perawatan profesional dengan peralatan modern'}
                </p>
                <Link href="/services" className="text-primary font-bold hover:underline">
                  {language === 'en' ? 'Learn More →' : 'Pelajari Lebih Lanjut →'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            {language === 'en' ? 'Ready for a Healthy Smile?' : 'Siap untuk Senyuman Sehat?'}
          </h2>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            {language === 'en' ? 'Contact Us' : 'Hubungi Kami'}
          </Link>
        </div>
      </section>
    </>
  );
}
