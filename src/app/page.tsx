'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import Head from 'next/head';

// Import components with SSR disabled for better performance
const Header = dynamic(() => import('@/components/Header'), { ssr: false });
const Hero = dynamic(() => import('@/components/Hero'), { ssr: false });
const About = dynamic(() => import('@/components/About'), { ssr: false });
const Gallery = dynamic(() => import('@/components/Gallery'), { ssr: false });
const BookingForm = dynamic(() => import('@/components/BookingForm'), { ssr: false });
const Footer = dynamic(() => import('@/components/Footer'), { ssr: false });

export default function Home() {
  // Add smooth scrolling for anchor links
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Smooth scroll for anchor links
      const handleAnchorClick = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
          e.preventDefault();
          const targetId = target.getAttribute('href');
          if (!targetId) return;
          
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            window.scrollTo({
              top: targetElement.getBoundingClientRect().top + window.pageYOffset - 80,
              behavior: 'smooth'
            });
          }
        }
      };

      document.addEventListener('click', handleAnchorClick);
      return () => document.removeEventListener('click', handleAnchorClick);
    }
  }, []);

  return (
    <>
      <Head>
        <title>Party Time Events | Premier Event Planning Services</title>
        <meta 
          name="description" 
          content="Professional event planning services for weddings, birthdays, corporate events, and themed parties. Let us make your special occasions truly memorable." 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="keywords" content="event planning, party organizer, wedding planner, corporate events, birthday parties, themed events" />
        <meta name="author" content="Party Time Events" />
        <meta property="og:title" content="Party Time Events | Premier Event Planning" />
        <meta 
          property="og:description" 
          content="Professional event planning services for all occasions. From concept to celebration — flawless events made simple." 
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://partytimeevents.com" />
        <meta property="og:image" content="/images/og-image.jpg" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Hero />
          <About />
          <Gallery />
          <BookingForm />
        </main>
      </div>
    </>
  );
}
