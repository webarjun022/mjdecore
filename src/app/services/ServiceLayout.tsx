import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface ServiceLayoutProps {
  title: string;
  subtitle: string;
  image: string;
  description: string;
  highlights: string[];
  ctaText: string;
  children?: React.ReactNode;
}

export default function ServiceLayout({
  title,
  subtitle,
  image,
  description,
  highlights,
  ctaText,
  children
}: ServiceLayoutProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-96 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h1>
            <p className="text-xl text-gray-200">{subtitle}</p>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-700 mb-8">{description}</p>
          
          <h2 className="text-2xl font-bold text-navy mb-6">Highlights</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {highlights.map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-gold mr-2">✓</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>

          {children}

          <div className="mt-12 text-center">
            <a 
              href="https://wa.me/917057472800" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gold text-navy font-semibold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all"
            >
              {ctaText}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
