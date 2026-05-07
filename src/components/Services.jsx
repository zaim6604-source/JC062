import { useState } from 'react';
import { Briefcase, FileCheck, FileText, UserCheck, Globe2 } from 'lucide-react';

const services = [
  {
    icon: Globe2,
    title: 'Overseas Employment',
    desc: 'End-to-end placement services connecting qualified professionals with verified Gulf employers across all major industries.',
    points: ['Job matching & placement', 'Employer verification', 'Pre-departure briefing'],
  },
  {
    icon: FileCheck,
    title: 'Visa Assistance',
    desc: 'Expert guidance through every visa category — work permits, employment visas, and residency arrangements.',
    points: ['Work permit processing', 'Embassy liaison', 'Status tracking'],
  },
  {
    icon: FileText,
    title: 'Documentation Support',
    desc: 'Full support for attestation, notarization, and authentication of all documents required for Gulf employment.',
    points: ['Document attestation', 'MOFA verification', 'Translation services'],
  },
  {
    icon: UserCheck,
    title: 'Candidate Guidance',
    desc: 'Personalized coaching and orientation to prepare candidates for life and work in their chosen Gulf destination.',
    points: ['Interview preparation', 'Cultural orientation', 'Career counselling'],
  },
  {
    icon: Briefcase,
    title: 'Gulf Recruitment',
    desc: 'Direct recruitment partnerships with top-tier Gulf companies seeking skilled professionals across all disciplines.',
    points: ['Corporate tie-ups', 'Bulk recruitment', 'Sector-specific hiring'],
  },
];

export default function Services() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="services" className="relative py-28 overflow-hidden" style={{ background: 'linear-gradient(180deg, #080C10 0%, #0B1510 50%, #080C10 100%)' }}>
      {/* Decorative orbs */}
      <div className="glow-orb w-96 h-96 bottom-0 right-0 opacity-10"
        style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.6) 0%, transparent 70%)' }} />
      <div className="glow-orb w-80 h-80 top-20 -left-20 opacity-8"
        style={{ background: 'radial-gradient(circle, rgba(26,92,69,0.8) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#C9A84C] text-xs tracking-[0.3em] mb-4" style={{ fontFamily: 'Cinzel, serif' }}>
            WHAT WE OFFER
          </p>
          <h2 className="section-heading text-white mb-4">
            Premium <span className="gold-text">Services</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-[rgba(248,244,238,0.55)] max-w-xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem' }}>
            Comprehensive solutions designed to make your Gulf employment journey seamless and successful.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            const isHovered = hovered === i;
            return (
              <div
                key={svc.title}
                className="relative rounded-xl p-7 cursor-default transition-all duration-400 group"
                style={{
                  background: isHovered
                    ? 'rgba(201,168,76,0.07)'
                    : 'rgba(255,255,255,0.03)',
                  backdropFilter: 'blur(16px)',
                  border: isHovered
                    ? '1px solid rgba(201,168,76,0.5)'
                    : '1px solid rgba(201,168,76,0.12)',
                  boxShadow: isHovered
                    ? '0 0 40px rgba(201,168,76,0.15), 0 8px 32px rgba(0,0,0,0.4)'
                    : '0 4px 20px rgba(0,0,0,0.3)',
                  transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                  transition: 'all 0.35s ease',
                  gridColumn: services.length === 5 && i === 4 ? 'auto' : 'auto',
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Animated highlight line */}
                <div
                  className="absolute top-0 left-0 right-0 h-px rounded-t-xl transition-all duration-400"
                  style={{
                    background: isHovered
                      ? 'linear-gradient(90deg, transparent, #C9A84C, transparent)'
                      : 'transparent',
                  }}
                />

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300"
                  style={{
                    background: isHovered
                      ? 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.05))'
                      : 'rgba(201,168,76,0.08)',
                    border: '1px solid rgba(201,168,76,0.2)',
                    boxShadow: isHovered ? '0 0 20px rgba(201,168,76,0.3)' : 'none',
                  }}
                >
                  <Icon
                    size={24}
                    style={{ color: isHovered ? '#E8C96A' : '#C9A84C', transition: 'color 0.3s' }}
                  />
                </div>

                {/* Title */}
                <h3
                  className="text-white text-lg font-semibold mb-3 transition-colors duration-300"
                  style={{
                    fontFamily: 'Cinzel, serif',
                    color: isHovered ? '#E8C96A' : '#F8F4EE',
                  }}
                >
                  {svc.title}
                </h3>

                {/* Description */}
                <p className="text-[rgba(248,244,238,0.55)] text-sm leading-relaxed mb-5"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.05rem' }}>
                  {svc.desc}
                </p>

                {/* Points */}
                <ul className="space-y-2">
                  {svc.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-xs text-[rgba(248,244,238,0.5)]">
                      <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#C9A84C' }} />
                      {pt}
                    </li>
                  ))}
                </ul>

                {/* Bottom glow */}
                {isHovered && (
                  <div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)' }}
                  />
                )}
              </div>
            );
          })}

          {/* Last card centered for 5 items */}
          <div className="hidden lg:block" style={{ gridColumn: 'auto' }} />
        </div>

        {/* Wrap last two in a centered row on lg */}
        <style>{`
          @media (min-width: 1024px) {
            .services-grid > *:nth-child(4),
            .services-grid > *:nth-child(5) {
              grid-column: span 1;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
