import { MapPin, Phone, Mail, ArrowUp, Briefcase, Globe2 } from 'lucide-react';

function FacebookIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

const quickLinks = [
  { label: 'Home', id: 'home' },
  { label: 'Journey', id: 'journey' },
  { label: 'Services', id: 'services' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #04070B 0%, #071019 50%, #04070B 100%)',
      }}
    >
      {/* Decorative Glow */}
      <div
        className="absolute top-0 right-0 w-[420px] h-[420px] opacity-10"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.5) 0%, transparent 70%)',
        }}
      />

      {/* Top Border */}
      <div
        className="w-full h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(59,130,246,0.5), transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <div
                className="text-3xl font-bold tracking-wide text-white mb-1"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                Jamshaid
              </div>

              <div
                className="text-sm tracking-[0.35em] text-blue-400 uppercase"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                Corporation
              </div>
            </div>

            <div
              className="w-14 h-0.5 mb-5"
              style={{
                background:
                  'linear-gradient(90deg, #3B82F6, transparent)',
              }}
            />

            <p
              className="text-[rgba(255,255,255,0.55)] text-sm leading-relaxed mb-6"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.05rem',
              }}
            >
              Delivering trusted overseas employment guidance, recruitment assistance,
              and international career pathways with professionalism and integrity.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/p/Jamshaid-Corporation-100094361169889/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(59,130,246,0.25)',
                }}
              >
                <FacebookIcon size={16} className="text-blue-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-blue-400 text-xs tracking-[0.25em] mb-6"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              NAVIGATION
            </h4>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-[rgba(255,255,255,0.55)] text-sm hover:text-blue-400 transition-colors flex items-center gap-2 group bg-transparent border-none outline-none cursor-pointer"
                  >
                    <div
                      className="w-0 group-hover:w-3 h-px transition-all duration-300"
                      style={{ background: '#3B82F6' }}
                    />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Expertise */}
          <div>
            <h4
              className="text-blue-400 text-xs tracking-[0.25em] mb-6"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              SPECIALIZED SERVICES
            </h4>

            <div className="space-y-4">
              {[
                'Overseas Recruitment',
                'Visa Assistance',
                'Travel Documentation',
                'International Placement',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 text-[rgba(255,255,255,0.55)] text-sm"
                >
                  <Briefcase
                    size={14}
                    className="text-blue-400 mt-0.5 flex-shrink-0"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-blue-400 text-xs tracking-[0.25em] mb-6"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              CONTACT DETAILS
            </h4>

            <div className="space-y-5">
              {/* Address */}
              <div className="flex gap-3">
                <MapPin
                  size={15}
                  className="text-blue-400 mt-1 flex-shrink-0"
                />
                <span className="text-[rgba(255,255,255,0.55)] text-sm leading-relaxed">
                  Office No. 9, Khurshid Palace, 1st Floor,
                  135 Kashmir Road, Rawalpindi
                </span>
              </div>

              {/* Phones */}
              <div className="flex gap-3">
                <Phone
                  size={15}
                  className="text-blue-400 mt-1 flex-shrink-0"
                />

                <div>
                  <a
                    href="tel:0515565470"
                    className="block text-[rgba(255,255,255,0.55)] text-sm hover:text-blue-400 transition-colors"
                  >
                    051-5565470
                  </a>

                  <a
                    href="tel:+923145142929"
                    className="block text-[rgba(255,255,255,0.55)] text-sm hover:text-blue-400 transition-colors"
                  >
                    +92 314 5142929
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-3">
                <Mail
                  size={15}
                  className="text-blue-400 mt-1 flex-shrink-0"
                />

                <a
                  href="mailto:2929alirao@gmail.com"
                  className="text-[rgba(255,255,255,0.55)] text-sm hover:text-blue-400 transition-colors break-all"
                >
                  2929alirao@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Motivational Line */}
        <div className="text-center py-8 border-t border-[rgba(59,130,246,0.12)]">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Globe2 size={18} className="text-blue-400" />
            <span
              className="text-white italic text-xl"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
              }}
            >
              “Connecting Ambition with Global Opportunities”
            </span>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-5 border-t border-[rgba(255,255,255,0.05)]">
          <p className="text-[rgba(255,255,255,0.28)] text-xs text-center">
            © {new Date().getFullYear()} Jamshaid Corporation. All rights reserved.
          </p>

          <p className="text-[rgba(255,255,255,0.2)] text-xs flex items-center gap-1">
            <MapPin size={11} />
            Rawalpindi, Punjab, Pakistan
          </p>

          {/* Scroll Top */}
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:-translate-y-1"
            style={{
              background: 'rgba(59,130,246,0.1)',
              border: '1px solid rgba(59,130,246,0.3)',
            }}
          >
            <ArrowUp size={15} className="text-blue-400" />
          </button>
        </div>
      </div>
    </footer>
  );
}