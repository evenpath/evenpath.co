import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ChatWidget from '@/components/chat-widget';
import SchedulingDialog from '@/components/scheduling-dialog'; // Import the new component
import { SchedulingProvider } from '@/hooks/use-scheduling-store'; // Assuming a provider for the store

export const metadata: Metadata = {
  title: 'EvenPath AI: AI-First Consulting for Automation & UX',
  description:
    'EvenPath AI supercharges businesses with AI-powered automation and expert UI/UX design. Streamline operations, reduce costs, and elevate user experiences to pave your path to innovation.',
  keywords: ['AI consulting', 'UI/UX design', 'business automation', 'AI solutions', 'process optimization', 'user experience', 'fintech AI', 'startup consulting'],
  authors: [{ name: 'The EvenPath Team', url: 'https://evenpath.co' }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'EvenPath AI: AI-First Consulting for Automation & UX',
    description: 'Pave Your Path to Innovation with AI-Powered Solutions. We blend cutting-edge AI automation with expert UI/UX design to streamline your business and elevate user experiences.',
    url: 'https://evenpath.co',
    siteName: 'EvenPath AI',
    images: [
      {
        url: 'https://picsum.photos/1200/630?grayscale', // Replace with your actual OG image URL
        width: 1200,
        height: 630,
        alt: 'EvenPath AI services for automation and design.',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EvenPath AI: AI-First Consulting for Automation & UX',
    description: 'Supercharge your business with AI automation and expert UI/UX design from EvenPath AI.',
    images: ['https://picsum.photos/1200/630?grayscale'], // Replace with your actual Twitter card image URL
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
