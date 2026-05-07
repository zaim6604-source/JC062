import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

function Particle({ style }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={style}
    />
  );
}

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: Math.random() * 4 + 1,
  left: Math.random() * 100,
  delay: Math.random() * 8,
  duration: Math.random() * 10 + 8,
  opacity: Math.random() * 0.5 + 0.1,
}));

export default function Hero() {
  const canvasRef = useRef(null);

  const scrollToOpportunities = () => {
    document.getElementById('opportunities')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1920&q=80')`,
        }}
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(8,12,16,0.75)] via-[rgba(8,12,16,0.55)] to-[rgba(8,12,16,0.95)]" />
      {/* Emerald Tint */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[rgba(13,59,46,0.3)] via-transparent to-[rgba(8,12,16,0.2)]" />

      {/* Floating Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: p.size + 'px',
            height: p.size + 'px',
            left: p.left + '%',
            bottom: '-10px',
            background: `radial-gradient(circle, rgba(201,168,76,${p.opacity}) 0%, transparent 70%)`,
            boxShadow: `0 0 ${p.size * 3}px rgba(201,168,76,0.4)`,
            animation: `particleRise ${p.duration}s ${p.delay}s linear infinite`,
          }}
        />
      ))}

      {/* Glow Orbs */}
      <div
        className="glow-orb w-96 h-96 -top-20 -left-20 opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(26,92,69,0.8) 0%, transparent 70%)' }}
      />
      <div
        className="glow-orb w-80 h-80 top-1/3 -right-10 opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.5) 0%, transparent 70%)' }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass-card px-5 py-2.5 mb-8 animate-fade-in">
          <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
          <span className="text-[#C9A84C] text-xs tracking-[0.25em]" style={{ fontFamily: 'Cinzel, serif' }}>
            PREMIUM OVERSEAS EMPLOYMENT
          </span>
        </div>

        {/* Heading */}
        <h1
          className="mb-6 text-white"
          style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 'clamp(2.2rem, 6vw, 4.5rem)',
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: '0.02em',
            textShadow: '0 4px 30px rgba(0,0,0,0.5)',
            animationDelay: '0.2s',
            animation: 'slideUp 0.9s ease-out 0.2s both',
          }}
        >
          Premium Pathways to
          <br />
          <span className="shimmer-text">Gulf Opportunities</span>
        </h1>

        {/* Divider */}
        <div className="section-divider mb-8" style={{ animation: 'slideUp 0.9s ease-out 0.4s both' }} />

        {/* Subheading */}
        <p
          className="text-[rgba(248,244,238,0.75)] max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
            fontStyle: 'italic',
            animation: 'slideUp 0.9s ease-out 0.5s both',
          }}
        >
          Trusted overseas employment services with modern global reach — connecting talent to the world's most prestigious Gulf destinations.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          style={{ animation: 'slideUp 0.9s ease-out 0.65s both' }}
        >
          <button
            onClick={scrollToOpportunities}
            className="btn-gold px-10 py-4 rounded-md text-sm w-full sm:w-auto"
          >
            START YOUR JOURNEY
          </button>
          <button
            onClick={scrollToContact}
            className="btn-outline-gold px-10 py-4 rounded-md text-sm w-full sm:w-auto"
          >
            CONTACT ADVISORS
          </button>
        </div>

        {/* Stats Row */}
        <div
          className="mt-16 grid grid-cols-3 gap-4 max-w-xl mx-auto"
          style={{ animation: 'slideUp 0.9s ease-out 0.8s both' }}
        >
          {[
            { num: '500+', label: 'Placements' },
            { num: '4', label: 'Gulf Countries' },
            { num: '10+', label: 'Years Experience' },
          ].map((s) => (
            <div key={s.label} className="glass-card py-3 px-2 text-center">
              <div className="gold-text text-xl font-bold" style={{ fontFamily: 'Cinzel, serif' }}>{s.num}</div>
              <div className="text-xs text-[rgba(248,244,238,0.5)] mt-0.5 tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToOpportunities}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[rgba(201,168,76,0.6)] hover:text-[#C9A84C] transition-colors"
      >
        <span className="text-xs tracking-[0.2em]" style={{ fontFamily: 'Cinzel, serif' }}>EXPLORE</span>
        <ChevronDown size={20} className="animate-bounce" />
      </button>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(35px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes particleRise {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 0.6; }
          100% { transform: translateY(-110vh) scale(0.3); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
