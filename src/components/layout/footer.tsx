import Link from 'next/link';

const Footer = () => {
  const navLinks = [
    { href: '#home', label: 'HOME' },
    { href: '#about', label: 'ABOUT' },
    { href: '#services', label: 'SERVICES' },
    { href: '#contact', label: 'CONTACT' },
  ];

  const legalLinks = [
    { href: '#privacy', label: 'PRIVACY' },
    { href: '#terms', label: 'TERMS' },
  ];

  return (
    <footer className="py-20 bg-slate-50">
      <div className="max-w-8xl mx-auto px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
        <Link href="/" className="relative mb-8 lg:mb-0">
            <div className="text-3xl font-bold tracking-wide relative">
              <span className="text-blue-950">Even</span>
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 bg-clip-text text-transparent animate-pulse">
                Path
              </span>
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-emerald-500 animate-pulse"></div>
            </div>
          </Link>
          <div className="flex flex-col lg:flex-row space-y-6 lg:space-y-0 lg:space-x-12">
            <div className="flex space-x-12">
              {navLinks.map((link) => (
                 <a key={link.href} href={link.href} className="text-sm text-gray-600 hover:text-blue-950 transition-colors font-medium tracking-wide">{link.label}</a>
              ))}
            </div>
            <div className="flex space-x-12">
              {legalLinks.map((link) => (
                <a key={`${link.href}-${link.label}`} href={link.href} className="text-sm text-gray-600 hover:text-blue-950 transition-colors font-medium tracking-wide">{link.label}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-12 pt-12">
          <p className="text-sm text-gray-500 font-medium tracking-wide">
            © {new Date().getFullYear()} EVENPATH. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
