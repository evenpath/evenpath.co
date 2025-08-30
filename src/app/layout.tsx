
import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ChatWidget from '@/components/chat-widget';
import SchedulingDialog from '@/components/scheduling-dialog';

export const metadata: Metadata = {
  title: 'EvenPath AI: AI Strategy, Product Management & UI/UX Consulting',
  description:
    'EvenPath AI delivers expert consulting in AI strategy, product management, and UI/UX design. We build intelligent automation and data-driven applications to accelerate business growth.',
  keywords: ['AI consulting', 'UI/UX design', 'product management', 'business automation', 'AI strategy', 'intelligent automation', 'enterprise AI', 'product roadmapping', 'agile project management', 'user experience', 'startup consulting'],
  authors: [{ name: 'The EvenPath Team', url: 'https://evenpath.co' }],
  creator: 'The EvenPath Team',
  publisher: 'EvenPath',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'EvenPath AI: AI Strategy, Product Management & UI/UX Consulting',
    description: 'We integrate AI strategy, data-driven product management, and expert UI/UX design to build solutions that deliver measurable business results.',
    url: 'https://evenpath.co',
    siteName: 'EvenPath AI',
    images: [
      {
        url: 'https://picsum.photos/1200/630', // A more professional placeholder
        width: 1200,
        height: 630,
        alt: 'EvenPath AI expert consulting for strategy, product, and design.',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EvenPath AI: AI Strategy, Product Management & UI/UX Consulting',
    description: 'Supercharge your business with expert consulting in AI strategy, product management, and user experience design from EvenPath AI.',
    images: ['https://picsum.photos/1200/630'], // Matching the Open Graph image
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background text-foreground font-body antialiased'
        )}
      >
          <Header />
          {children}
          <Footer />
          <ChatWidget />
          <SchedulingDialog />
          <Toaster />
      </body>
    </html>
  );
}
