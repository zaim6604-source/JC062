import { MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

function FacebookIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}
function InstagramIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}

const quickLinks = [
  { label: 'Home', id: 'home' },
  { label: 'Opportunities', id: 'opportunities' },
  { label: 'Services', id: 'services' },
  { label: 'Why Choose Us', id: 'why-us' },
  { label: 'Contact', id: 'contact' },
];

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden" style={{ background: '#050810' }}>
      {/* Top gold line */}
      <div className="w-full h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.5), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <div className="text-2xl font-bold tracking-widest shimmer-text mb-1" style={{ fontFamily: 'Cinzel, serif' }}>
                YAJ GULF
              </div>
              <div className="text-xs tracking-[0.4em] text-[rgba(201,168,76,0.6)]" style={{ fontFamily: 'Cinzel, serif' }}>
                OVERSEAS EMPLOYMENT PROMOTER
              </div>
            </div>
            <div className="w-12 h-0.5 mb-4" style={{ background: 'linear-gradient(90deg, #C9A84C, transparent)' }} />
            <p className="text-[rgba(248,244,238,0.45)] text-sm leading-relaxed mb-5"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem' }}>
              Connecting Pakistani talent with premium Gulf opportunities through trusted, transparent, and professional overseas employment services.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(201,168,76,0.3)]"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(201,168,76,0.2)' }}>
                <FacebookIcon size={15} className="text-[#C9A84C]" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(201,168,76,0.3)]"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(201,168,76,0.2)' }}>
                <InstagramIcon size={15} className="text-[#C9A84C]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#C9A84C] text-xs tracking-widest mb-5" style={{ fontFamily: 'Cinzel, serif' }}>
              QUICK LINKS
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-[rgba(248,244,238,0.5)] text-sm hover:text-[#C9A84C] transition-colors flex items-center gap-2 group bg-transparent border-none outline-none cursor-pointer"
                  >
                    <div className="w-0 group-hover:w-3 h-px transition-all duration-300"
                      style={{ background: '#C9A84C' }} />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-[#C9A84C] text-xs tracking-widest mb-5" style={{ fontFamily: 'Cinzel, serif' }}>
              GULF DESTINATIONS
            </h4>
            <ul className="space-y-3">
              {['United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Sultanate of Oman'].map((d) => (
                <li key={d}>
                  <button
                    onClick={() => document.getElementById('opportunities')?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-[rgba(248,244,238,0.5)] text-sm hover:text-[#C9A84C] transition-colors flex items-center gap-2 group bg-transparent border-none outline-none cursor-pointer"
                  >
                    <div className="w-0 group-hover:w-3 h-px transition-all duration-300"
                      style={{ background: '#C9A84C' }} />
                    {d}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#C9A84C] text-xs tracking-widest mb-5" style={{ fontFamily: 'Cinzel, serif' }}>
              CONTACT
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin size={14} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
                <span className="text-[rgba(248,244,238,0.5)] text-sm leading-relaxed">
                  786 Yaj Gulf Tower, Main Murree Road, Bhara Kahu, Islamabad
                </span>
              </div>
              <div className="flex gap-3">
                <Phone size={14} className="text-[#C9A84C] flex-shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+925123222202" className="block text-[rgba(248,244,238,0.5)] text-sm hover:text-[#C9A84C] transition-colors">
                    +92 51-2322202
                  </a>
                  <a href="tel:+923398544444" className="block text-[rgba(248,244,238,0.5)] text-sm hover:text-[#C9A84C] transition-colors">
                    +92 339-8544444
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail size={14} className="text-[#C9A84C] flex-shrink-0 mt-0.5" />
                <a href="mailto:yajgulf@gmail.com" className="text-[rgba(248,244,238,0.5)] text-sm hover:text-[#C9A84C] transition-colors">
                  yajgulf@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="text-center py-8 border-t border-[rgba(201,168,76,0.1)]">
          <p className="shimmer-text text-xl font-light mb-6 italic"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem' }}>
            "Elevating Careers Beyond Borders"
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-[rgba(255,255,255,0.05)]">
          <p className="text-[rgba(248,244,238,0.3)] text-xs text-center">
            © {new Date().getFullYear()} Yaj Gulf OEP. All rights reserved.
          </p>
          <p className="text-[rgba(248,244,238,0.2)] text-xs">
            Overseas Employment Promoter — Islamabad, Pakistan
          </p>
          {/* Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-9 h-9 rounded-lg flex items-center justify-center hover:shadow-[0_0_15px_rgba(201,168,76,0.3)] transition-all hover:-translate-y-1"
            style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)' }}
          >
            <ArrowUp size={14} className="text-[#C9A84C]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
