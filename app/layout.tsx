import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dr. Moises Faria dos Santos',
  description: 'Advogado Trabalhista e Previdenciário',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
