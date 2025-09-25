import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Marcos Passeio',
  description: 'Site turístico com Next.js + GraphCMS + Drizzle + Tailwind',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
