import { useState } from 'react';
import {
  Briefcase,
  FileCheck,
  FileText,
  Users,
  Plane,
  ShieldCheck,
} from 'lucide-react';

const services = [
  {
    icon: Briefcase,
    title: 'International Job Placement',
    desc: 'Professional overseas recruitment solutions connecting skilled candidates with trusted Gulf employers across multiple industries.',
    points: [
      'Verified overseas vacancies',
      'Skill-based recruitment',
      'Employer coordination',
    ],
  },
  {
    icon: FileCheck,
    title: 'Visa Processing Assistance',
    desc: 'Complete support for employment visa procedures, approvals, and overseas travel documentation.',
    points: [
      'Employment visa guidance',
      'Application processing',
      'Travel clearance support',
    ],
  },
  {
    icon: FileText,
    title: 'Document Attestation',
    desc: 'Reliable attestation and verification services for educational, professional, and legal documents.',
    points: [
      'Educational attestation',
      'MOFA & embassy support',
      'Professional verification',
    ],
  },
  {
    icon: Users,
    title: 'Candidate Consultation',
    desc: 'Personalized consultation sessions helping candidates prepare for interviews and overseas careers.',
    points: [
      'Interview preparation',
      'Career counselling',
      'Overseas guidance',
    ],
  },
  {
    icon: Plane,
    title: 'Travel & Departure Support',
    desc: 'Smooth travel arrangements and departure coordination for candidates heading abroad for employment.',
    points: [
      'Flight coordination',
      'Pre-departure briefing',
      'Travel assistance',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Recruitment Network',
    desc: 'Strong partnerships with reputable Gulf companies ensuring transparent and secure hiring processes.',
    points: [
      'Verified employers',
      'Transparent process',
      'Long-term partnerships',
    ],
  },
];

export default function Services() {
  const [hovered, setHovered] = useState(null);

  return (
    <section
      id="services"
      className="relative py-28 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #070B11 0%, #0A121A 50%, #070B11 100%)',
      }}
    >
      {/* Background Glow */}
      <div
        className="absolute top-10 right-0 w-[500px] h-[500px] opacity-10 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(196,154,63,0.55) 0%, transparent 70%)',
        }}
      />

      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-10 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.35) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-[#C49A3F] text-xs tracking-[0.35em] mb-4"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            PROFESSIONAL RECRUITMENT SERVICES
          </p>

          <h2 className="section-heading text-white mb-5">
            Complete Overseas{' '}
            <span className="gold-text">Employment Solutions</span>
          </h2>

          <div className="section-divider mb-6" />

          <p
            className="text-[rgba(248,244,238,0.58)] max-w-2xl mx-auto leading-relaxed"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.18rem',
            }}
          >
            Jamshaid Corporation delivers trusted manpower and recruitment
            services designed to simplify your journey toward international
            employment opportunities.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            const isHovered = hovered === i;

            return (
              <div
                key={svc.title}
                className="relative overflow-hidden rounded-2xl p-8 group"
                style={{
                  background: isHovered
                    ? 'rgba(196,154,63,0.08)'
                    : 'rgba(255,255,255,0.03)',
                  border: isHovered
                    ? '1px solid rgba(196,154,63,0.45)'
                    : '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(18px)',
                  boxShadow: isHovered
                    ? '0 0 40px rgba(196,154,63,0.14)'
                    : '0 10px 30px rgba(0,0,0,0.35)',
                  transform: isHovered
                    ? 'translateY(-6px)'
                    : 'translateY(0)',
                  transition: 'all 0.4s ease',
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Top Accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{
                    background: isHovered
                      ? 'linear-gradient(90deg, transparent, rgba(196,154,63,0.95), transparent)'
                      : 'transparent',
                    transition: '0.4s ease',
                  }}
                />

                {/* Floating Glow */}
                <div
                  className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(196,154,63,0.14) 0%, transparent 70%)',
                  }}
                />

                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{
                    background: isHovered
                      ? 'linear-gradient(135deg, rgba(196,154,63,0.2), rgba(196,154,63,0.05))'
                      : 'rgba(196,154,63,0.08)',
                    border: '1px solid rgba(196,154,63,0.2)',
                    boxShadow: isHovered
                      ? '0 0 25px rgba(196,154,63,0.25)'
                      : 'none',
                    transition: 'all 0.35s ease',
                  }}
                >
                  <Icon
                    size={28}
                    className={
                      isHovered ? 'text-[#E8C96A]' : 'text-[#C49A3F]'
                    }
                  />
                </div>

                {/* Title */}
                <h3
                  className="mb-4 text-xl font-semibold transition-colors duration-300"
                  style={{
                    fontFamily: 'Cinzel, serif',
                    color: isHovered ? '#E8C96A' : '#FFFFFF',
                  }}
                >
                  {svc.title}
                </h3>

                {/* Description */}
                <p
                  className="text-[rgba(248,244,238,0.6)] leading-relaxed mb-6"
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1.05rem',
                  }}
                >
                  {svc.desc}
                </p>

                {/* Feature Points */}
                <div className="space-y-3">
                  {svc.points.map((pt) => (
                    <div
                      key={pt}
                      className="flex items-center gap-3 text-sm text-[rgba(248,244,238,0.55)]"
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: '#C49A3F' }}
                      />

                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom Accent */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(196,154,63,0.5), transparent)',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom Section */}
        <div
          className="mt-16 rounded-2xl p-8 md:p-10 text-center"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(196,154,63,0.12)',
          }}
        >
          <p
            className="text-[#C49A3F] text-xs tracking-[0.3em] mb-4"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            JAMSHAID CORPORATION
          </p>

          <h3
            className="text-white mb-4"
            style={{
              fontFamily: 'Cinzel, serif',
              fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
            }}
          >
            Your Trusted Partner for Gulf Recruitment
          </h3>

          <p
            className="text-[rgba(248,244,238,0.55)] max-w-3xl mx-auto leading-relaxed"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.08rem',
            }}
          >
            From recruitment and documentation to visa processing and travel
            support, we provide complete overseas employment solutions with
            professionalism, transparency, and dedication.
          </p>
        </div>
      </div>
    </section>
  );
}