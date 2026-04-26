'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CareersPage() {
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

  const positions = [
    {
      en: 'Dentist',
      bm: 'Dokter Gigi',
      desc_en: 'We are looking for experienced dentists',
      desc_bm: 'Kami mencari dokter gigi berpengalaman'
    },
    {
      en: 'Dental Surgery Assistant (DSA)',
      bm: 'Asisten Bedah Gigi (DSA)',
      desc_en: 'Support our dental team with clinical assistance',
      desc_bm: 'Dukung tim gigi kami dengan bantuan klinis'
    }
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">{language === 'en' ? 'Careers' : 'Karir'}</h1>
        </div>
      </section>

      {/* Careers Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white p-8 rounded-lg shadow mb-12">
          <h2 className="text-2xl font-bold mb-4">
            {language === 'en' ? 'Join Our Team' : 'Bergabunglah dengan Tim Kami'}
          </h2>
          <p className="text-gray-700 mb-4">
            {language === 'en'
              ? 'We are a growing dental clinic looking for passionate professionals to join our team.'
              : 'Kami adalah klinik gigi yang berkembang mencari profesional yang bersemangat untuk bergabung dengan tim kami.'}
          </p>
        </div>

        {/* Open Positions */}
        <h3 className="text-2xl font-bold mb-8">
          {language === 'en' ? 'Open Positions' : 'Posisi Terbuka'}
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
          {positions.map((pos, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow">
              <h4 className="text-xl font-bold mb-2">
                {language === 'en' ? pos.en : pos.bm}
              </h4>
              <p className="text-gray-600 mb-4">
                {language === 'en' ? pos.desc_en : pos.desc_bm}
              </p>
              <Link href="/contact" className="text-primary font-bold hover:underline">
                {language === 'en' ? 'Apply Now' : 'Lamar Sekarang'} →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
