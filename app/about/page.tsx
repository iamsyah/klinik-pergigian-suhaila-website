'use client';

import { useState, useEffect } from 'react';

export default function AboutPage() {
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
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">{language === 'en' ? 'About Us' : 'Tentang Kami'}</h1>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">
            {language === 'en' ? 'Welcome to Klinik Pergigian Suhaila' : 'Selamat Datang di Klinik Pergigian Suhaila'}
          </h2>
          <p className="text-gray-700 mb-4">
            {language === 'en'
              ? 'We are a professional dental clinic dedicated to providing high-quality dental care services to patients in Denai Alam and surrounding areas.'
              : 'Kami adalah klinik gigi profesional yang berdedikasi untuk memberikan layanan perawatan gigi berkualitas tinggi kepada pasien di Denai Alam dan sekitarnya.'}
          </p>
          
          <h3 className="text-xl font-bold mt-8 mb-4">
            {language === 'en' ? 'Our Mission' : 'Misi Kami'}
          </h3>
          <p className="text-gray-700 mb-4">
            {language === 'en'
              ? 'To provide accessible, affordable, and professional dental care that improves the oral health and quality of life of our patients.'
              : 'Memberikan layanan perawatan gigi yang dapat diakses, terjangkau, dan profesional yang meningkatkan kesehatan gigi dan kualitas hidup pasien kami.'}
          </p>

          <h3 className="text-xl font-bold mt-8 mb-4">
            {language === 'en' ? 'Our Team' : 'Tim Kami'}
          </h3>
          <p className="text-gray-700">
            {language === 'en'
              ? 'Our experienced dentists and dental professionals are committed to delivering exceptional care in a comfortable and friendly environment.'
              : 'Dokter gigi dan profesional gigi kami yang berpengalaman berkomitmen untuk memberikan perawatan yang luar biasa dalam lingkungan yang nyaman dan ramah.'}
          </p>
        </div>
      </section>
    </>
  );
}
