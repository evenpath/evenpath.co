import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import ChatWidget from '@/components/chat-widget';

export const metadata: Metadata = {
  title: 'EvenPath AI: AI-First Consulting',
  description:
    'Pave Your Path to Innovation with AI-Powered Solutions. We blend cutting-edge AI automation with expert UI/UX design to streamline your business and elevate user experiences.',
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
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'min-h-screen bg-white text-gray-900 font-body antialiased'
        )}
      >
        {children}
        <Toaster />
        <ChatWidget />
      </body>
    </html>
  );
}
