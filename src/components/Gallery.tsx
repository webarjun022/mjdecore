'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// Gallery images
const galleryImages = [
  // Birthday Section
  { 
    id: 1, 
    src: '/images/event4.jpeg', 
    alt: 'Elegant Birthday Celebration', 
    category: 'birthday',
    title: 'Luxury Birthday Setup',
    description: 'Elegant balloon decorations with gold accents for a special birthday celebration.'
  },
  { 
    id: 2, 
    src: '/images/event5.jpg', 
    alt: 'Vibrant Birthday Party', 
    category: 'birthday',
    title: 'Colorful Birthday Bash',
    description: 'Vibrant and colorful theme perfect for a fun-filled birthday party.'
  },
  
  // Wedding Section
  { 
    id: 3, 
    src: '/images/event1.jpg', 
    alt: 'Wedding Reception', 
    category: 'wedding',
    title: 'Royal Wedding Setup',
    description: 'Elegant wedding reception with luxurious decorations.'
  },
  { 
    id: 4, 
    src: '/images/event2.jpg', 
    alt: 'Wedding Mandap', 
    category: 'wedding',
    title: 'Traditional Mandap',
    description: 'Beautifully decorated mandap for the perfect wedding ceremony.'
  },
  
  // Corporate Section
  { 
    id: 5, 
    src: '/images/event1.jpg', 
    alt: 'Corporate Gala', 
    category: 'corporate',
    title: 'Corporate Gala Night',
    description: 'Sophisticated setup for corporate events and galas.'
  },
  
  // Themed Section
  { 
    id: 6, 
    src: '/images/event2.jpg', 
    alt: 'Themed Party', 
    category: 'themed',
    title: 'Enchanted Garden Theme',
    description: 'Magical garden-themed party setup with fairy lights and floral decorations.'
  },
];

const categories = ['all', 'wedding', 'birthday', 'corporate', 'themed'];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(filteredImages[index].id);
    setCurrentIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const navigate = (direction: 'prev' | 'next') => {
    let newIndex;
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % filteredImages.length;
    } else {
      newIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    }
    setCurrentIndex(newIndex);
  };

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  // Reset loading state when category changes
  useEffect(() => {
    setIsLoading(true);
  }, [selectedCategory]);

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-navy mb-4">
            Our <span className="text-gold">Gallery</span>
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setIsLoading(true);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-gold text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer"
              onClick={() => openLightbox(index)}
            >
              <div className="aspect-w-16 aspect-h-9 w-full h-64">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  onLoadingComplete={handleImageLoad}
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white/90 text-navy px-4 py-2 rounded-full text-sm font-medium">
                    View Details
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                <h3 className="text-white font-semibold">{image.title}</h3>
                <p className="text-sm text-gray-200">{image.category}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
                <button
                  onClick={closeLightbox}
                  className="absolute -top-10 right-0 text-white hover:text-gold transition-colors"
                >
                  <FaTimes size={24} />
                </button>
                
                <div className="relative h-[70vh] w-full">
                  <Image
                    src={filteredImages[currentIndex].src}
                    alt={filteredImages[currentIndex].alt}
                    fill
                    className="object-contain"
                  />
                </div>

                <div className="mt-4 text-white text-center">
                  <h3 className="text-2xl font-bold mb-2">{filteredImages[currentIndex].title}</h3>
                  <p className="text-gray-300">{filteredImages[currentIndex].description}</p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate('prev');
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-gold transition-colors"
                >
                  <FaChevronLeft size={24} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate('next');
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-gold transition-colors"
                >
                  <FaChevronRight size={24} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gallery;
