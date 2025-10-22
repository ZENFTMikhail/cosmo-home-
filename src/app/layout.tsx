
import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/useLanguage';
import { CartProvider } from '@/context/useCart';
import { Toaster } from '@/components/UI/sonner';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: 'CosmoHome',
  description: 'CosmoHome - инновационные решения',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <LanguageProvider>
            <Navigation />
            <main className='mt-16'>
              {children}
            </main>
            <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
