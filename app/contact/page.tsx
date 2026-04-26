'use client';

import { useState, useEffect } from 'react';

export default function ContactPage() {
  const [language, setLanguage] = useState<'en' | 'bm'>('en');
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Formspree integration will be added here
    console.log(formData);
  };

  if (!mounted) return null;

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">{language === 'en' ? 'Contact Us' : 'Hubungi Kami'}</h1>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold mb-8">
              {language === 'en' ? 'Contact Information' : 'Informasi Kontak'}
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-2">📍 {language === 'en' ? 'Address' : 'Alamat'}</h3>
                <p className="text-gray-600">Denai Alam, Selangor, Malaysia</p>
              </div>
              
              <div>
                <h3 className="font-bold text-lg mb-2">📞 {language === 'en' ? 'Phone' : 'Telepon'}</h3>
                <p className="text-gray-600">(Your Phone Number)</p>
              </div>
              
              <div>
                <h3 className="font-bold text-lg mb-2">⏰ {language === 'en' ? 'Hours' : 'Jam Operasional'}</h3>
                <p className="text-gray-600">
                  {language === 'en'
                    ? 'Monday - Friday: 9:00 AM - 6:00 PM'
                    : 'Senin - Jumat: 09:00 - 18:00'}
                </p>
                <p className="text-gray-600">
                  {language === 'en'
                    ? 'Saturday: 9:00 AM - 2:00 PM'
                    : 'Sabtu: 09:00 - 14:00'}
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form (Formspree ready) */}
          <div>
            <h2 className="text-2xl font-bold mb-8">
              {language === 'en' ? 'Send us a Message' : 'Kirim Pesan'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">
                  {language === 'en' ? 'Name' : 'Nama'}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  {language === 'en' ? 'Email' : 'Email'}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  {language === 'en' ? 'Phone' : 'Telepon'}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  {language === 'en' ? 'Message' : 'Pesan'}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-opacity-90 transition"
              >
                {language === 'en' ? 'Send Message' : 'Kirim Pesan'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
