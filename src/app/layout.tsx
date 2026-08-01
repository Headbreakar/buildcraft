import type { Metadata } from 'next';
import { Playfair_Display } from 'next/font/google';
import ThemeRegistry from '@/components/ThemeRegistry';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'BuildCraft | Award-Winning Construction Company',
  description: 'From concept to completion, we deliver exceptional construction services backed by 25+ years of excellence.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={playfair.variable}>
      <body style={{ margin: 0, padding: 0, backgroundColor: '#090a0c' }}>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
