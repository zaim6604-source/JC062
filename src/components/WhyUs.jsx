import { useEffect, useRef, useState } from 'react';
import { Shield, Users, Zap, Globe } from 'lucide-react';

const stats = [
  { value: 500, suffix: '+', label: 'Successful Placements', icon: Users, desc: 'Candidates placed in top Gulf companies across all sectors.' },
  { value: 10, suffix: '+', label: 'Years of Experience', icon: Globe, desc: 'Over a decade of trusted overseas employment expertise.' },
  { value: 98, suffix: '%', label: 'Client Satisfaction', icon: Shield, desc: 'Consistently high ratings from candidates and employers alike.' },
  { value: 72, suffix: 'hrs', label: 'Avg. Response Time', icon: Zap, desc: 'Lightning-fast communication and consultation turnaround.' },
];

function AnimatedCounter({ target, suffix, isVisible }) {
  const [count, setCount] = useState(0);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (isVisible && !animatedRef.current) {
      animatedRef.current = true;
      const duration = 2000;
      const steps = 60;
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
    }
  }, [isVisible, target]);

  return (
    <span>
      {count}{suffix}
    </span>
  );
}

const pillars = [
  { icon: Shield, title: 'Trusted Support', desc: 'Every candidate receives dedicated personal support from application to arrival.' },
  { icon: Users, title: 'Professional Coordination', desc: 'Seamless liaison between candidates, employers, and immigration authorities.' },
  { icon: Zap, title: 'Fast Communication', desc: 'Rapid response channels ensure you are never left waiting for answers.' },
  { icon: Globe, title: 'Gulf Market Experience', desc: 'Deep market knowledge across UAE, KSA, Qatar, and Oman ecosystems.' },
];

export default function WhyUs() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-28 overflow-hidden bg-[#080C10]">
      {/* Background */}
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(13,59,46,0.18) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#C9A84C] text-xs tracking-[0.3em] mb-4" style={{ fontFamily: 'Cinzel, serif' }}>
            OUR DISTINCTION
          </p>
          <h2 className="section-heading text-white mb-4">
            Why Choose <span className="gold-text">Yaj Gulf OEP</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-[rgba(248,244,238,0.55)] max-w-xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem' }}>
            We combine deep Gulf market expertise with a commitment to transparent, professional service.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="glass-card p-6 text-center group hover:border-[rgba(201,168,76,0.5)] transition-all duration-300"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
              >
                <div
                  className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center"
                  style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)' }}
                >
                  <Icon size={20} className="text-[#C9A84C]" />
                </div>
                <div
                  className="gold-text text-3xl font-bold mb-1"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  <AnimatedCounter target={s.value} suffix={s.suffix} isVisible={isVisible} />
                </div>
                <div className="text-white text-sm font-medium mb-2" style={{ fontFamily: 'Cinzel, serif', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
                  {s.label}
                </div>
                <div className="text-[rgba(248,244,238,0.4)] text-xs leading-relaxed hidden group-hover:block transition-all">
                  {s.desc}
                </div>
              </div>
            );
          })}
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="relative p-6 rounded-xl transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(201,168,76,0.12)',
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                {/* Gold accent line */}
                <div className="w-8 h-0.5 mb-4" style={{ background: 'linear-gradient(90deg, #C9A84C, transparent)' }} />
                <div className="flex items-center gap-3 mb-3">
                  <Icon size={18} className="text-[#C9A84C]" />
                  <h3 className="text-white text-sm font-semibold" style={{ fontFamily: 'Cinzel, serif' }}>
                    {p.title}
                  </h3>
                </div>
                <p className="text-[rgba(248,244,238,0.5)] text-sm leading-relaxed"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem' }}>
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
