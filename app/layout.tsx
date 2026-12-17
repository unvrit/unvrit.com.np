import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'UNVR TECH | Best Technology Training Center in Pokhara',
  description: 'Top-notch technology training courses in Pokhara, Nepal. Full stack development, UI/UX design, and digital marketing.',
  openGraph: {
    title: 'UNVR TECH | Best Technology Training Center in Pokhara',
    description: 'Top-notch technology training courses in Pokhara, Nepal.',
    url: 'https://unvrtech.com/',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'UNVR TECH | Best Technology Training Center in Pokhara',
    description: 'Top-notch technology training courses in Pokhara, Nepal.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
