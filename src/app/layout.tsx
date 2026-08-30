import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ClientProviders } from '@/components/providers/ClientProviders';

export const metadata: Metadata = {
  title: 'TravelGuard AI – Intelligent Travel Disruption Recovery Engine',
  description:
    'AI-powered travel disruption recovery engine that understands your entire itinerary, calculates cascading ripple effects, and automatically creates optimal multi-plan recovery strategies.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-white min-h-screen flex flex-col selection:bg-brand-red selection:text-white">
        <ClientProviders>
          <Navbar />
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            {children}
          </main>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}

