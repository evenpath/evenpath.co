import Link from 'next/link';

const Footer = () => {
  const navLinks = [
    { href: '#home', label: 'HOME' },
    { href: '#about', label: 'ABOUT' },
    { href: '#services', label: 'SERVICES' },
    { href: '#contact', label: 'CONTACT' },
  ];

  const legalLinks = [
    { href: '#', label: 'PRIVACY' },
    { href: '#', label: 'TERMS' },
  ];

  return (
    <footer className="py-24 bg-slate-50">
      <div className="max-w-8xl mx-auto px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
          <div className="text-4xl font-extralight tracking-wider text-blue-950 mb-12 lg:mb-0">
            EvenPath
          </div>
          <div className="flex flex-col lg:flex-row space-y-8 lg:space-y-0 lg:space-x-16">
            <div className="flex space-x-16">
              {navLinks.map((link) => (
                 <a key={link.href} href={link.href} className="text-sm text-blue-800/50 hover:text-blue-950 transition-colors font-light tracking-widest">{link.label}</a>
              ))}
            </div>
            <div className="flex space-x-16">
              {legalLinks.map((link) => (
                <a key={`${link.href}-${link.label}`} href={link.href} className="text-sm text-blue-800/50 hover:text-blue-950 transition-colors font-light tracking-widest">{link.label}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200 mt-16 pt-16">
          <p className="text-sm text-blue-800/50 font-light tracking-widest">
            © {new Date().getFullYear()} EVENPATH. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
