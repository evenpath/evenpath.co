
'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, MessageSquare } from 'lucide-react';
import Logo from '@/components/logo';
import { useChatStore } from '@/hooks/use-chat-store';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { setIsOpen } = useChatStore();

  const navLinks = [
    { href: '/#home', label: 'HOME' },
    { href: '/#about', label: 'ABOUT' },
    { href: '/#services', label: 'SERVICES' },
  ];

  return (
    <header className="fixed top-0 w-full bg-white/98 backdrop-blur-sm z-40">
      <div className="max-w-8xl mx-auto px-8 lg:px-12">
        <div className="flex items-center justify-between h-24">
          {/* Mobile Burger & Logo */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-blue-950 mr-4"
              aria-label="Toggle mobile menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
            <Link href="/" className="flex items-center" aria-label="EvenPath Home">
              <Logo />
            </Link>
          </div>

          {/* Desktop Logo & Nav */}
          <div className="hidden lg:flex items-center space-x-12">
            <Link href="/" className="flex items-center space-x-3" aria-label="EvenPath Home">
              <Logo />
            </Link>
            <nav className="flex items-center space-x-12">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-600 hover:text-blue-950 transition-colors font-medium tracking-wide"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Chat button for mobile */}
          <div className="flex items-center lg:hidden">
               <Button
                onClick={() => setIsOpen(true)}
                variant="outline"
                size="icon"
                className="h-12 w-12 rounded-full bg-slate-100 border-slate-200 text-gray-600 hover:text-blue-950 hover:bg-slate-200"
              >
                <MessageSquare size={24}/>
                <span className="sr-only">Chat with us</span>
              </Button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div className={cn("lg:hidden bg-white border-b border-gray-100", isMenuOpen ? "block" : "hidden")}>
          <div className="px-8 py-6">
            <div className="space-y-4 mb-6">
              {navLinks.map((link) => (
                 <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="block text-gray-600 hover:text-blue-950 font-medium tracking-wide">{link.label}</a>
              ))}
            </div>
          </div>
      </div>
    </header>
  );
};

export default Header;
