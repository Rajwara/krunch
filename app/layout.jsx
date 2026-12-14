import { Anton, Inter } from 'next/font/google';
import './globals.css';

const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton', display: 'swap' });
const inter = Inter({ weight: ['400', '500', '600', '700', '800'], subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata = {
  title: 'KRUNCH chips',
  description:
    'KRUNCH — thin-cut chips cooked in small batches. Loud on purpose. Browse nine flavours, grab a bag or build your own 3-pack.',
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#c8102e' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
