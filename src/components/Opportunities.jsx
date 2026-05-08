import { useState } from 'react';
import { MapPin, ArrowRight, Briefcase, Building2 } from 'lucide-react';

const destinations = [
  {
    name: 'Saudi Arabia',
    short: 'KSA',
    city: 'Riyadh & Dammam',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=80',
    desc: 'Strong demand for skilled workers in construction, logistics, engineering, and industrial sectors.',
    tag: 'Hiring Now',
    jobs: 'Construction • Drivers • Technicians',
  },
  {
    name: 'United Arab Emirates',
    short: 'UAE',
    city: 'Dubai & Sharjah',
    image: 'https://images.unsplash.com/photo-1526495124232-a04e1849168c?auto=format&fit=crop&w=900&q=80',
    desc: 'Modern business environment with opportunities in hospitality, transport, and corporate industries.',
    tag: 'Top Market',
    jobs: 'Hospitality • Office Staff • Security',
  },
  {
    name: 'Qatar',
    short: 'QTR',
    city: 'Doha',
    image: 'https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?auto=format&fit=crop&w=900&q=80',
    desc: 'Growing infrastructure and service industries offering competitive overseas employment packages.',
    tag: 'Fast Growth',
    jobs: 'MEP • Welders • Supervisors',
  },
  {
    name: 'Oman',
    short: 'OMN',
    city: 'Muscat',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80',
    desc: 'Reliable opportunities across oil & gas support services, maintenance, and technical trades.',
    tag: 'Trusted Sector',
    jobs: 'Maintenance • Operators • Helpers',
  },
];

export default function Opportunities() {
  const [hovered, setHovered] = useState(null);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="opportunities"
      className="relative py-28 overflow-hidden bg-[#070B11]"
    >
      {/* Background Effects */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] opacity-10 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(196,154,63,0.45) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-[#C49A3F] text-xs tracking-[0.35em] mb-4"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            GLOBAL RECRUITMENT NETWORK
          </p>

          <h2 className="section-heading text-white mb-5">
            Overseas Career{' '}
            <span className="gold-text">Destinations</span>
          </h2>

          <div className="section-divider mb-6" />

          <p
            className="text-[rgba(248,244,238,0.58)] max-w-2xl mx-auto leading-relaxed"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.18rem',
            }}
          >
            Jamshaid Corporation connects Pakistani professionals with
            reputable employers across leading Gulf markets through trusted
            overseas recruitment services.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest, i) => (
            <div
              key={dest.short}
              className="relative overflow-hidden rounded-2xl group"
              style={{
                height: '460px',
                border:
                  hovered === i
                    ? '1px solid rgba(196,154,63,0.75)'
                    : '1px solid rgba(255,255,255,0.08)',
                boxShadow:
                  hovered === i
                    ? '0 0 40px rgba(196,154,63,0.18)'
                    : '0 12px 40px rgba(0,0,0,0.45)',
                transition: 'all 0.45s ease',
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
                style={{
                  backgroundImage: `url('${dest.image}')`,
                  transform:
                    hovered === i ? 'scale(1.1)' : 'scale(1)',
                }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(5,8,14,0.97)] via-[rgba(5,8,14,0.45)] to-[rgba(5,8,14,0.15)]" />

              {/* Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(196,154,63,0.06), transparent)',
                }}
              />

              {/* Tag */}
              <div className="absolute top-5 right-5 z-10">
                <span
                  className="px-3 py-1 rounded-full text-[10px] tracking-[0.18em]"
                  style={{
                    background: 'rgba(196,154,63,0.14)',
                    border: '1px solid rgba(196,154,63,0.4)',
                    color: '#C49A3F',
                    fontFamily: 'Cinzel, serif',
                  }}
                >
                  {dest.tag}
                </span>
              </div>

              {/* Country Code */}
              <div className="absolute top-5 left-5 z-10">
                <span
                  className="text-white opacity-15 text-3xl font-bold"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  {dest.short}
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                {/* Location */}
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={13} className="text-[#C49A3F]" />
                  <span
                    className="text-[#C49A3F] text-xs tracking-[0.15em]"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    {dest.city}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="text-white text-xl font-semibold mb-3"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  {dest.name}
                </h3>

                {/* Description */}
                <p
                  className="text-[rgba(248,244,238,0.65)] leading-relaxed mb-5"
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1rem',
                    maxHeight: hovered === i ? '120px' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.45s ease',
                  }}
                >
                  {dest.desc}
                </p>

                {/* Jobs */}
                <div
                  className="flex items-start gap-2 mb-5"
                  style={{
                    opacity: hovered === i ? 1 : 0.75,
                    transition: '0.3s ease',
                  }}
                >
                  <Briefcase
                    size={14}
                    className="text-[#C49A3F] mt-0.5 flex-shrink-0"
                  />

                  <span
                    className="text-[rgba(248,244,238,0.55)] text-xs leading-relaxed"
                    style={{ letterSpacing: '0.05em' }}
                  >
                    {dest.jobs}
                  </span>
                </div>

                {/* CTA */}
                <button
                  onClick={scrollToContact}
                  className="flex items-center gap-2 text-[#C49A3F] hover:text-[#E8C96A] transition-colors"
                  style={{
                    fontFamily: 'Cinzel, serif',
                    fontSize: '0.75rem',
                    letterSpacing: '0.15em',
                  }}
                >
                  EXPLORE OPENINGS
                  <ArrowRight
                    size={14}
                    className={`transition-transform duration-300 ${
                      hovered === i ? 'translate-x-1.5' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Bottom Accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[2px]"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(196,154,63,0.8), transparent)',
                }}
              />
            </div>
          ))}
        </div>

        {/* Bottom Feature Strip */}
        <div
          className="mt-16 rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(196,154,63,0.15)',
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3">
            {[
              {
                icon: Building2,
                title: 'Verified Employers',
                text: 'We work with trusted overseas companies and recruitment partners.',
              },
              {
                icon: Briefcase,
                title: 'Multiple Job Categories',
                text: 'From technical trades to hospitality and office staff positions.',
              },
              {
                icon: MapPin,
                title: 'Gulf-Wide Opportunities',
                text: 'Career placements across Saudi Arabia, UAE, Qatar, and Oman.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className={`p-8 ${
                    idx !== 2
                      ? 'border-b md:border-b-0 md:border-r border-[rgba(196,154,63,0.1)]'
                      : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: 'rgba(196,154,63,0.08)',
                        border: '1px solid rgba(196,154,63,0.18)',
                      }}
                    >
                      <Icon size={20} className="text-[#C49A3F]" />
                    </div>

                    <div>
                      <h4
                        className="text-white text-sm tracking-[0.12em] mb-2"
                        style={{ fontFamily: 'Cinzel, serif' }}
                      >
                        {item.title}
                      </h4>

                      <p className="text-[rgba(248,244,238,0.5)] text-sm leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}