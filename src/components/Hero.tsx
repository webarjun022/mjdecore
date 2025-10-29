'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Suspense, Component, ErrorInfo, ReactNode } from 'react';
import dynamic from 'next/dynamic';

// Import components with SSR disabled
const TypingText = dynamic(() => import('@/components/TypingText'), {
  ssr: false,
  loading: () => <span>You Celebrate.</span>
});

const HeroSlideshow = dynamic(() => import('@/components/HeroSlideshow'), {
  ssr: false,
  loading: () => (
    <div 
      className="absolute inset-0 w-full h-full bg-cover bg-center"
      style={{
        backgroundImage: 'url(/images/event1.jpg)',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="absolute inset-0 bg-navy/50"></div>
    </div>
  )
});

// Error boundary component
interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Hero component error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="text-center p-4 text-white">
          <h2>Something went wrong loading the hero section.</h2>
        </div>
      );
    }

    return this.props.children;
  }
}

const Hero = () => {
  return (
    <ErrorBoundary>
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Slideshow */}
        <div className="absolute inset-0 z-0">
          <Suspense fallback={
            <div 
              className="absolute inset-0 w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: 'url(/images/event1.jpg)',
                backgroundPosition: 'center',
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
              }}
            >
              <div className="absolute inset-0 bg-navy/50"></div>
            </div>
          }>
            <HeroSlideshow />
          </Suspense>
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 z-10 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ maxWidth: '56rem' }}
            className="mx-auto"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              We Plan. <TypingText />
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto">
              From concept to celebration — flawless events made simple.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                href="#book-now" 
                className="bg-gold text-navy px-8 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all hover:shadow-lg transform hover:-translate-y-1"
              >
                Book Now
              </Link>
              <Link 
                href="#gallery" 
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:bg-opacity-10 transition-all"
              >
                View Gallery
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10">
          <div className="animate-bounce w-8 h-14 border-4 border-white rounded-full flex justify-center p-2">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </section>
    </ErrorBoundary>
  );
};

export default Hero;