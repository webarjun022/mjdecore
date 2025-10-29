import { ReactNode } from 'react';
import dynamic from 'next/dynamic';
import Header from './Header';
import Footer from './Footer';

// Import with SSR disabled to prevent hydration issues
const FloatingActionButton = dynamic(
  () => import('./FloatingActionButton'),
  { ssr: false }
);

type AppLayoutProps = {
  children: ReactNode;
};

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <FloatingActionButton />
    </div>
  );
}
