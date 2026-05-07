import { useState } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';

const destinations = [
  {
    name: 'United Arab Emirates',
    short: 'UAE',
    city: 'Dubai & Abu Dhabi',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    desc: 'World-class infrastructure, tax-free income, and unmatched career growth in the heart of the Gulf.',
    tag: 'Top Destination',
  },
  {
    name: 'Saudi Arabia',
    short: 'KSA',
    city: 'Riyadh & Jeddah',
    image: 'https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=800&q=80',
    desc: 'Vision 2030 is creating thousands of new opportunities across construction, tech, healthcare, and more.',
    tag: 'High Demand',
  },
  {
    name: 'Qatar',
    short: 'QAT',
    city: 'Doha',
    image: 'https://images.unsplash.com/photo-1577948163860-e2c5fea3e2ca?auto=format&fit=crop&w=800&q=80',
    desc: 'Booming economy with premium salaries, luxury living standards, and rapid infrastructure expansion.',
    tag: 'Premium Pay',
  },
  {
    name: 'Oman',
    short: 'OMN',
    city: 'Muscat',
    image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=800&q=80',
    desc: 'Stable, welcoming environment with strong demand in oil & gas, tourism, and engineering sectors.',
    tag: 'Stable Market',
  },
];

export default function Opportunities() {
  const [hovered, setHovered] = useState(null);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="opportunities" className="relative py-28 overflow-hidden bg-[#080C10]">
      {/* Background Glow */}
      <div
        className="glow-orb w-[500px] h-[500px] top-0 left-1/2 -translate-x-1/2 opacity-10"
        style={{ background: 'radial-gradient(circle, rgba(26,92,69,0.9) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#C9A84C] text-xs tracking-[0.3em] mb-4" style={{ fontFamily: 'Cinzel, serif' }}>
            EXPLORE DESTINATIONS
          </p>
          <h2 className="section-heading text-white mb-4">
            Gulf <span className="gold-text">Opportunities</span> Await
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-[rgba(248,244,238,0.55)] max-w-xl mx-auto text-base leading-relaxed" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem' }}>
            Discover premium career pathways across the most dynamic economies in the world.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {destinations.map((dest, i) => (
            <div
              key={dest.short}
              className="relative rounded-xl overflow-hidden cursor-pointer group"
              style={{
                border: hovered === i ? '1px solid rgba(201,168,76,0.7)' : '1px solid rgba(201,168,76,0.2)',
                boxShadow: hovered === i ? '0 0 40px rgba(201,168,76,0.3)' : '0 4px 20px rgba(0,0,0,0.4)',
                transition: 'all 0.4s ease',
                height: '420px',
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* BG Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
                style={{
                  backgroundImage: `url('${dest.image}')`,
                  transform: hovered === i ? 'scale(1.08)' : 'scale(1)',
                }}
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(8,12,16,0.95)] via-[rgba(8,12,16,0.5)] to-[rgba(8,12,16,0.15)]" />

              {/* Tag */}
              <div className="absolute top-4 right-4 z-10">
                <span className="text-[10px] px-3 py-1 rounded-full tracking-widest"
                  style={{
                    background: 'rgba(201,168,76,0.15)',
                    border: '1px solid rgba(201,168,76,0.5)',
                    color: '#C9A84C',
                    fontFamily: 'Cinzel, serif',
                  }}>
                  {dest.tag}
                </span>
              </div>

              {/* Country Code */}
              <div className="absolute top-4 left-4 z-10">
                <span className="text-2xl font-bold opacity-20 text-white" style={{ fontFamily: 'Cinzel, serif' }}>
                  {dest.short}
                </span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                <div className="flex items-center gap-1.5 mb-2">
                  <MapPin size={12} className="text-[#C9A84C]" />
                  <span className="text-[#C9A84C] text-xs tracking-wider" style={{ fontFamily: 'Cinzel, serif' }}>
                    {dest.city}
                  </span>
                </div>
                <h3 className="text-white text-lg font-semibold mb-2" style={{ fontFamily: 'Cinzel, serif' }}>
                  {dest.name}
                </h3>
                <p
                  className="text-[rgba(248,244,238,0.6)] text-sm leading-relaxed mb-4"
                  style={{
                    maxHeight: hovered === i ? '80px' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.4s ease',
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1rem',
                  }}
                >
                  {dest.desc}
                </p>
                <button
                  onClick={scrollToContact}
                  className="flex items-center gap-2 text-xs text-[#C9A84C] hover:text-[#E8C96A] transition-colors"
                  style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.1em' }}
                >
                  APPLY NOW <ArrowRight size={13} className={`transition-transform duration-300 ${hovered === i ? 'translate-x-1' : ''}`} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
