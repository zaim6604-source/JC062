import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = ['Home', 'Opportunities', 'Services', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-[rgba(8,12,16,0.92)] backdrop-blur-xl border-b border-[rgba(201,168,76,0.15)]'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-col leading-none cursor-pointer" onClick={() => scrollTo('home')}>
          <span
            className="text-xl font-bold tracking-widest shimmer-text"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            YAJ GULF
          </span>
          <span
            className="text-xs tracking-[0.35em] text-[rgba(201,168,76,0.7)] mt-0.5"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            OEP
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item === 'Home' ? 'home' : item.toLowerCase())}
              className="nav-link bg-transparent border-none outline-none"
            >
              {item.toUpperCase()}
            </button>
          ))}
          <button
            onClick={() => scrollTo('contact')}
            className="btn-gold px-5 py-2.5 rounded-md text-xs"
          >
            GET STARTED
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-[#C9A84C] p-1"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-2 mx-4 glass-card p-6 flex flex-col gap-5">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item === 'Home' ? 'home' : item.toLowerCase())}
              className="nav-link text-left bg-transparent border-none outline-none py-1"
            >
              {item.toUpperCase()}
            </button>
          ))}
          <button
            onClick={() => scrollTo('contact')}
            className="btn-gold px-5 py-2.5 rounded-md text-xs text-center"
          >
            GET STARTED
          </button>
        </div>
      )}
    </nav>
  );
}
