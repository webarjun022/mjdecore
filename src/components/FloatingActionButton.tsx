'use client';

import { useState } from 'react';
import { FaPhone, FaWhatsapp, FaInstagram } from 'react-icons/fa';

export default function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false);

  const handleCall = () => {
    window.location.href = 'tel:7057472800';
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/7057472800', '_blank');
  };

  const handleInstagram = () => {
    window.open('https://www.instagram.com/mjevents_pune', '_blank');
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end space-y-3">
      {isOpen && (
        <>
          <button
            onClick={handleWhatsApp}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 transition-all transform hover:scale-110"
            aria-label="WhatsApp"
          >
            <FaWhatsapp size={24} />
          </button>
          <button
            onClick={handleInstagram}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-pink-600 text-white shadow-lg hover:bg-pink-700 transition-all transform hover:scale-110"
            aria-label="Instagram"
          >
            <FaInstagram size={24} />
          </button>
          <button
            onClick={handleCall}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700 transition-all transform hover:scale-110"
            aria-label="Call"
          >
            <FaPhone size={20} />
          </button>
        </>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-center w-14 h-14 rounded-full bg-yellow-500 text-navy shadow-lg hover:bg-yellow-600 transition-all transform ${isOpen ? 'rotate-45' : ''}`}
        aria-label={isOpen ? 'Close menu' : 'Contact options'}
      >
        <FaPhone size={24} className={isOpen ? 'rotate-180' : ''} />
      </button>
    </div>
  );
}
