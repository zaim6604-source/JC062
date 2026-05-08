
import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Globe2,
  ChevronRight,
} from 'lucide-react';

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'Services', id: 'services' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', onScroll);

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);

    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
      });
    }

    setOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        padding: scrolled ? '14px 0' : '22px 0',
        background: scrolled
          ? 'rgba(5,8,22,0.82)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(18px)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(255,255,255,0.06)'
          : '1px solid transparent',
        boxShadow: scrolled
          ? '0 10px 40px rgba(0,0,0,0.28)'
          : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo('home')}
          className="flex items-center gap-3 bg-transparent border-none outline-none cursor-pointer group"
        >
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-105"
            style={{
              background:
                'linear-gradient(135deg, rgba(59,130,246,0.22), rgba(168,85,247,0.22))',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 0 30px rgba(59,130,246,0.12)',
            }}
          >
            <Globe2 size={20} className="text-sky-300" />
          </div>

          <div className="flex flex-col items-start leading-none">
            <span
              className="text-white tracking-[0.18em]"
              style={{
                fontFamily: 'Cinzel, serif',
                fontSize: '1.05rem',
                fontWeight: 700,
              }}
            >
              JAMSHAID
            </span>

            <span
              className="text-[10px] uppercase tracking-[0.35em] mt-1"
              style={{
                color: 'rgba(148,163,184,0.72)',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              Corporation
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="relative bg-transparent border-none outline-none cursor-pointer transition-all duration-300 group"
              style={{
                color: 'rgba(255,255,255,0.72)',
                fontSize: '0.82rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              {item.label}

              <span
                className="absolute left-0 -bottom-2 h-px w-0 transition-all duration-300 group-hover:w-full"
                style={{
                  background:
                    'linear-gradient(90deg, #60A5FA, #A78BFA)',
                }}
              />
            </button>
          ))}

          {/* CTA */}
          <button
            onClick={() => scrollTo('contact')}
            className="flex items-center gap-2 px-5 py-3 rounded-xl transition-all duration-300 hover:-translate-y-1"
            style={{
              background:
                'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
              color: '#fff',
              fontSize: '0.76rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              fontFamily: 'Inter, sans-serif',
              boxShadow: '0 10px 30px rgba(59,130,246,0.25)',
            }}
          >
            Get Consultation
            <ChevronRight size={14} />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300"
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#E2E8F0',
          }}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open
            ? 'max-h-[500px] opacity-100'
            : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pt-4">
          <div
            className="rounded-3xl p-6 flex flex-col gap-5"
            style={{
              background: 'rgba(10,15,30,0.88)',
              border: '1px solid rgba(255,255,255,0.06)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 25px 60px rgba(0,0,0,0.35)',
            }}
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="flex items-center justify-between bg-transparent border-none outline-none text-left py-2 transition-all duration-300 hover:translate-x-1"
                style={{
                  color: 'rgba(255,255,255,0.78)',
                  fontSize: '0.88rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                {item.label}

                <ChevronRight size={15} className="text-sky-300" />
              </button>
            ))}

            {/* Mobile CTA */}
            <button
              onClick={() => scrollTo('contact')}
              className="w-full py-3 rounded-xl mt-2 transition-all duration-300 hover:-translate-y-1"
              style={{
                background:
                  'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
                color: '#fff',
                fontSize: '0.78rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              Contact Our Team
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

