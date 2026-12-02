import { Bitter, Karla } from 'next/font/google';
import './globals.css';

const bitter = Bitter({ subsets: ['latin'], variable: '--font-bitter', display: 'swap' });
const karla = Karla({ subsets: ['latin'], variable: '--font-karla', display: 'swap' });

export const metadata = {
  title: 'Sehuli Living | Pererenan, Bali',
  description: 'A cosy retreat home in Pererenan for restful stays, surf, yoga and guest-hosted retreats.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bitter.variable} ${karla.variable}`}>
      <body>{children}</body>
    </html>
  );
}
