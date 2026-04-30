import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'First 30 Days — Genomelink',
  description: 'Guided onboarding journey for DNA match research',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
