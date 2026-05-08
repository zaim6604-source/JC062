import { useEffect, useRef, useState } from 'react';
import {
  ShieldCheck,
  Users,
  TimerReset,
  Building2,
  BadgeCheck,
  BriefcaseBusiness,
  Globe2,
  MessageCircleMore,
} from 'lucide-react';

const stats = [
  {
    value: 800,
    suffix: '+',
    label: 'Overseas Deployments',
    icon: BriefcaseBusiness,
    desc: 'Skilled manpower successfully deployed to Gulf countries and international markets.',
    color: '#3B82F6',
  },
  {
    value: 12,
    suffix: '+',
    label: 'Industry Experience',
    icon: Globe2,
    desc: 'Years of recruitment expertise helping candidates build careers abroad.',
    color: '#06B6D4',
  },
  {
    value: 96,
    suffix: '%',
    label: 'Trusted Reputation',
    icon: BadgeCheck,
    desc: 'Strong credibility built through transparent guidance and dependable support.',
    color: '#10B981',
  },
  {
    value: 24,
    suffix: '/7',
    label: 'Client Assistance',
    icon: MessageCircleMore,
    desc: 'Fast communication channels for candidates and overseas employers.',
    color: '#F59E0B',
  },
];

function AnimatedCounter({ target, suffix, isVisible }) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (isVisible && !hasAnimated.current) {
      hasAnimated.current = true;

      const duration = 2200;
      const steps = 65;
      const increment = target / steps;

      let current = 0;

      const interval = setInterval(() => {
        current += increment;

        if (current >= target) {
          setCount(target);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }
  }, [isVisible, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

const strengths = [
  {
    icon: ShieldCheck,
    title: 'Reliable Recruitment',
    desc: 'Ethical and transparent overseas hiring processes designed for long-term trust.',
  },
  {
    icon: Users,
    title: 'Candidate Focused',
    desc: 'Dedicated support for every applicant from consultation to final departure.',
  },
  {
    icon: TimerReset,
    title: 'Efficient Processing',
    desc: 'Quick coordination for documentation, interviews, visas, and employer approvals.',
  },
  {
    icon: Building2,
    title: 'Global Employer Network',
    desc: 'Strong relationships with reputable overseas companies across multiple industries.',
  },
];

export default function WhyUs() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative py-28 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #060B14 0%, #09111D 45%, #060B14 100%)',
      }}
    >
      {/* Background Glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, rgba(59,130,246,0.12) 0%, transparent 65%)',
        }}
      />

      <div
        className="absolute top-0 left-0 w-[420px] h-[420px] opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(6,182,212,0.25) 0%, transparent 70%)',
        }}
      />

      <div
        className="absolute bottom-0 right-0 w-[380px] h-[380px] opacity-15"
        style={{
          background:
            'radial-gradient(circle, rgba(16,185,129,0.2) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-[#3B82F6] text-xs tracking-[0.35em] mb-4"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            WHY JAMSHAID CORPORATION
          </p>

          <h2
            className="text-white mb-4"
            style={{
              fontFamily: 'Cinzel, serif',
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              fontWeight: 700,
            }}
          >
            Excellence Built on{' '}
            <span
              style={{
                background:
                  'linear-gradient(135deg, #60A5FA, #06B6D4, #10B981)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Trust & Opportunity
            </span>
          </h2>

          <div className="section-divider mb-6" />

          <p
            className="text-[rgba(255,255,255,0.58)] max-w-2xl mx-auto leading-relaxed"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '1rem',
            }}
          >
            Jamshaid Corporation provides professional overseas recruitment
            solutions with transparent guidance, efficient processing, and
            strong international employer connections.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {stats.map((s) => {
            const Icon = s.icon;

            return (
              <div
                key={s.label}
                className="relative overflow-hidden rounded-2xl p-6 group transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: `1px solid ${s.color}25`,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
                }}
              >
                {/* Glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at top, ${s.color}15 0%, transparent 70%)`,
                  }}
                />

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 relative z-10"
                  style={{
                    background: `${s.color}15`,
                    border: `1px solid ${s.color}30`,
                  }}
                >
                  <Icon size={24} color={s.color} />
                </div>

                {/* Counter */}
                <div
                  className="text-3xl font-bold mb-2 relative z-10"
                  style={{
                    fontFamily: 'Cinzel, serif',
                    color: s.color,
                  }}
                >
                  <AnimatedCounter
                    target={s.value}
                    suffix={s.suffix}
                    isVisible={isVisible}
                  />
                </div>

                <h3
                  className="text-white text-sm mb-3 relative z-10"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 600,
                    letterSpacing: '0.03em',
                  }}
                >
                  {s.label}
                </h3>

                <p
                  className="text-[rgba(255,255,255,0.45)] text-xs leading-relaxed relative z-10"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Strength Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {strengths.map((item, i) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="relative rounded-2xl p-7 overflow-hidden transition-all duration-300 hover:-translate-y-1 group"
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(59,130,246,0.12)',
                  backdropFilter: 'blur(14px)',
                }}
              >
                {/* Accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(59,130,246,0.5), transparent)',
                  }}
                />

                {/* Number */}
                <div
                  className="absolute top-5 right-5 text-4xl opacity-5 font-bold"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  0{i + 1}
                </div>

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: 'rgba(59,130,246,0.1)',
                    border: '1px solid rgba(59,130,246,0.2)',
                  }}
                >
                  <Icon size={20} className="text-[#60A5FA]" />
                </div>

                {/* Title */}
                <h3
                  className="text-white text-base mb-3"
                  style={{
                    fontFamily: 'Cinzel, serif',
                    fontWeight: 600,
                  }}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  className="text-[rgba(255,255,255,0.5)] text-sm leading-relaxed"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  {item.desc}
                </p>

                {/* Bottom Glow */}
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-3/4 h-px transition-all duration-500"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(59,130,246,0.4), transparent)',
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}