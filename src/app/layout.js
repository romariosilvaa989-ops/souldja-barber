import { Montserrat } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://souldja-barber.vercel.app'),
  title: 'Souldja Barber — Barbeiro ao Domicílio Premium',
  description:
    'Barbeiro ao domicílio nível premium em Portugal. Sem filas, sem espera. O Diogo Sousa vai até si com qualidade e precisão profissional.',
  keywords: [
    'barbeiro ao domicílio',
    'barbeiro premium Portugal',
    'Diogo Sousa',
    'Souldja Barber',
    'corte de cabelo em casa',
    'barbearia ao domicílio Setúbal',
    'barbearia ao domicílio Lisboa',
  ],
  authors: [{ name: 'Diogo Sousa' }],
  openGraph: {
    title: 'Souldja Barber — Barbeiro ao Domicílio Premium',
    description: 'Sem filas. Sem espera. Eu vou até si.',
    type: 'website',
    locale: 'pt_PT',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Souldja Barber — Barbeiro ao Domicílio Premium',
    description: 'Sem filas. Sem espera. Eu vou até si.',
  },
  robots: 'index, follow',
};

export const viewport = {
  themeColor: '#0B0B0B',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-PT" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}
