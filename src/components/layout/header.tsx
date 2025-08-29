'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#home', label: 'HOME' },
    { href: '#about', label: 'ABOUT' },
    { href: '#services', label: 'SERVICES' },
    { href: '#contact', label: 'CONTACT' },
  ];

  return (
    <header className="fixed top-0 w-full bg-background/98 backdrop-blur-sm z-50">
      <div className="max-w-8xl mx-auto px-8 lg:px-12">
        <div className="flex items-center justify-between h-24">
          <Link href="/" className="text-4xl font-extralight tracking-wider text-blue-950">
            EvenPath
          </Link>
          
          <nav className="hidden lg:flex items-center space-x-16">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-blue-900/70 hover:text-blue-950 transition-colors font-light tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-blue-900/70 hover:text-blue-950"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100">
          <div className="px-8 py-6 space-y-4">
            {navLinks.map((link) => (
               <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="block text-blue-900/70 hover:text-blue-950 font-light tracking-wide">{link.label}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
