'use client';

import { useState, useEffect } from 'react';

export default function ServicesPage() {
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

  const services = [
    {
      en: 'General Dentistry',
      bm: 'Kedokteran Gigi Umum',
      desc_en: 'Routine check-ups, cleanings, and preventive care',
      desc_bm: 'Pemeriksaan rutin, pembersihan, dan perawatan preventif'
    },
    {
      en: 'Orthodontics',
      bm: 'Ortodonti',
      desc_en: 'Teeth straightening and bite correction',
      desc_bm: 'Pelurusan gigi dan koreksi gigitan'
    },
    {
      en: 'Cosmetic Dentistry',
      bm: 'Kosmetik Gigi',
      desc_en: 'Teeth whitening and cosmetic treatments',
      desc_bm: 'Pemutihan gigi dan perawatan kosmetik'
    },
    {
      en: 'Root Canal Treatment',
      bm: 'Perawatan Saluran Akar',
      desc_en: 'Professional endodontic treatment',
      desc_bm: 'Perawatan endodontik profesional'
    },
    {
      en: 'Dental Implants',
      bm: 'Implan Gigi',
      desc_en: 'Advanced tooth replacement solutions',
      desc_bm: 'Solusi penggantian gigi canggih'
    },
    {
      en: 'Pediatric Dentistry',
      bm: 'Kedokteran Gigi Anak',
      desc_en: 'Specialized care for children',
      desc_bm: 'Perawatan khusus untuk anak-anak'
    }
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">{language === 'en' ? 'Our Services' : 'Layanan Kami'}</h1>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-xl font-bold mb-2">
                {language === 'en' ? service.en : service.bm}
              </h3>
              <p className="text-gray-600">
                {language === 'en' ? service.desc_en : service.desc_bm}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
