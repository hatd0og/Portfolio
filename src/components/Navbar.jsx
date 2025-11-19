import { useState, useEffect } from 'react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Check initial theme
    const checkTheme = () => {
      const htmlElement = document.documentElement;
      setIsDark(htmlElement.classList.contains('dark'));
    };

    checkTheme();

    // Watch for theme changes
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? isDark
              ? 'bg-black/80 backdrop-blur-md shadow-lg'
              : 'bg-white/80 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-15">
            {/* Logo */}
          <div className="flex-shrink-0 z-50">
            <a href="#" className="text-xl font-bold tracking-wide text-primary transition-colors duration-200">
              Arvilyn Kate Nicerio
            </a>
          </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`transition-colors duration-200 text-base font-light tracking-wide ${
                    isDark
                      ? 'text-white hover:text-blue-400'
                      : 'text-gray-900 hover:text-blue-600'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Burger Menu Button */}
            <div className="md:hidden z-50">
              <button
                onClick={toggleMenu}
                className="relative w-10 h-10 flex flex-col justify-center items-center group"
                aria-label="Toggle menu"
              >
                <span
                  className={`block h-0.5 w-6 transition-all duration-300 ease-out ${
                    isDark ? 'bg-white' : 'bg-gray-900'
                  } ${
                    isOpen
                      ? 'rotate-45 translate-y-0'
                      : '-translate-y-2'
                  }`}
                />
                <span
                  className={`block h-0.5 w-6 transition-all duration-300 ease-out ${
                    isDark ? 'bg-white' : 'bg-gray-900'
                  } ${
                    isOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-0.5 w-6 transition-all duration-300 ease-out ${
                    isDark ? 'bg-white' : 'bg-gray-900'
                  } ${
                    isOpen
                      ? '-rotate-45 translate-y-0'
                      : 'translate-y-2'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ease-in-out ${
          isDark
            ? 'bg-slate-900/95 backdrop-blur-lg'
            : 'bg-white/95 backdrop-blur-lg'
        } ${
          isOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-2xl font-light tracking-wide transition-all duration-300 ${
                isDark
                  ? 'text-white hover:text-blue-400'
                  : 'text-gray-900 hover:text-blue-600'
              } ${
                isOpen
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-4 opacity-0'
              }`}
              style={{
                transitionDelay: isOpen ? `${index * 100}ms` : '0ms',
              }}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

export default Navbar;