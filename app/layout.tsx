import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SPEC.LAB',
  description: 'The Forza configurator for real purchases. Premium performance lab.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
