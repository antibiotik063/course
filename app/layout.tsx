import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/contexts/AuthContext';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'Vibe Coding | Eurasia Technology',
  description:
    'MVP образовательной платформы с личным кабинетом, модулями курса и уроками, которые читаются напрямую из Markdown-файлов.',
  keywords: ['AI разработка', 'курс программирования', 'vibe coding', 'Eurasia Technology', 'обучение AI', 'Claude Code', 'Lovable'],
  authors: [{ name: 'Eurasia Technology' }],
  openGraph: {
    title: 'Vibe Coding | Eurasia Technology',
    description: 'Курс по AI-разработке с личным кабинетом, модульной навигацией и уроками из Markdown.',
    type: 'website',
    locale: 'ru_RU',
    siteName: 'Vibe Coding',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vibe Coding | Eurasia Technology',
    description: 'Курс по AI-разработке с личным кабинетом, модульной навигацией и уроками из Markdown.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="dark">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
