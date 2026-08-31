import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({ variable: '--font-sans', subsets: ['latin'] });
const playfair = Playfair_Display({ variable: '--font-display', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Tudoporta | Portas, Portões e Automatismos',
  description: 'Soluções à medida de portas, portões, automatismos e grades em Chaves e região.',
  openGraph: { title: 'Tudoporta — Abrimos caminho à sua segurança', description: 'Portas, portões, automatismos e grades à medida.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt"><body className={`${inter.variable} ${playfair.variable}`}>{children}</body></html>;
}
