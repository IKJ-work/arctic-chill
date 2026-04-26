import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Arctic Chill — Precision AC Services',
  description: 'Advanced air conditioning installation, maintenance, and repair. Futuristic precision engineering for your comfort.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
