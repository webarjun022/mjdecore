'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, HTMLMotionProps } from 'framer-motion';
import { FaSearchPlus, FaTimes } from 'react-icons/fa';



type PortfolioItem = {
  id: number;
  title: string;
  location: string;
  category: 'all' | 'wedding' | 'birthday' | 'corporate' | 'anniversary';
  image: string;
  aspect: 'landscape' | 'portrait' | 'square';
};

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: 'Elegant Wedding',
    location: 'Pune',
    category: 'wedding',
    image: '/images/event1.jpg',
    aspect: 'landscape',
  },
  {
    id: 2,
    title: 'Corporate Gala',
    location: 'Hyatt',
    category: 'corporate',
    image: '/images/event2.jpg',
    aspect: 'portrait',
  },
  {
    id: 3,
    title: 'Sweet Sixteen',
    location: 'Private Residence',
    category: 'birthday',
    image: '/images/event4.jpeg',
    aspect: 'square',
  },
  {
    id: 4,
    title: 'Golden Anniversary',
    location: 'Taj Hotel',
    category: 'anniversary',
    image: '/images/event5.jpg',
    aspect: 'landscape',
  },
  {
    id: 5,
    title: 'Corporate Conference',
    location: 'Convention Center',
    category: 'corporate',
    image: '/images/event6.jpg',
    aspect: 'landscape',
  },
  {
    id: 6,
    title: 'Wedding Reception',
    location: 'Grand Ballroom',
    category: 'wedding',
    image: '/images/event7.jpg',
    aspect: 'portrait',
  },
  {
    id: 7,
    title: 'Birthday Bash',
    location: 'Party Hall',
    category: 'birthday',
    image: '/images/event8.jpg',
    aspect: 'square',
  },
  {
    id: 8,
    title: 'Anniversary Celebration',
    location: 'Luxury Resort',
    category: 'anniversary',
    image: '/images/event9.jpg',
    aspect: 'landscape',
  },
  {
    id: 9,
    title: 'Wedding Decor',
    location: 'Banquet Hall',
    category: 'wedding',
    image: '/images/event1.jpg', // Reusing event1.jpg as event3 is missing
    aspect: 'portrait',
  }
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null);

  const filteredItems = selectedCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  const getAspectClass = (aspect: string) => {
    switch (aspect) {
      case 'landscape': return 'md:col-span-2 aspect-video';
      case 'portrait': return 'md:row-span-2 aspect-[3/4]';
      default: return 'aspect-square';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 flex items-center justify-center bg-gradient-to-r from-navy to-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Our Portfolio
            </h1>
          </motion.div>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gold-light font-light"
            >
            Where Creativity Meets Celebration
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['All', 'Wedding', 'Birthday', 'Corporate', 'Anniversary'].map((category) => {
            const categoryValue = category.toLowerCase();
            return (
              <button
                key={categoryValue}
                onClick={() => setSelectedCategory(categoryValue === 'all' ? 'all' : categoryValue.toLowerCase() as any)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === categoryValue.toLowerCase() || 
                  (categoryValue === 'all' && selectedCategory === 'all')
                    ? 'bg-gold text-navy'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-4">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              className={`relative group overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:z-10 ${getAspectClass(item.aspect)}`}
              onClick={() => setSelectedImage(item)}
            >
              <motion.div
                className="h-full w-full"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              >
                <Image
                  src={item.image}
                  alt={`${item.title} - ${item.location}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <h3 className="text-white text-xl font-bold">{item.title}</h3>
                  <p className="text-gray-200 text-sm">{item.location}</p>
                  <div className="absolute top-4 right-4 bg-black/50 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <FaSearchPlus className="text-white" />
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-24 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">
            Inspired by Our Work?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's Create Something Extraordinary Together
          </p>
          <a
            href="https://wa.me/7057472800"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gold text-navy font-semibold px-8 py-3 rounded-full hover:bg-opacity-90 transition-all transform hover:scale-105"
          >
            Contact Us on WhatsApp
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <button 
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gold transition-colors"
          >
            <FaTimes size={28} />
          </button>
          <div className="relative w-full max-w-6xl h-[80vh]">
            <Image
              src={selectedImage.image}
              alt={`${selectedImage.title} - ${selectedImage.location}`}
              fill
              className="object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
              <h3 className="text-xl font-bold text-white mb-1">{selectedImage.title}</h3>
              <p className="text-gold">{selectedImage.location}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
