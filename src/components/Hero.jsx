import { ChevronDown, Building2, Globe2, Users } from 'lucide-react';

const particles = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  size: Math.random() * 5 + 1,
  left: Math.random() * 100,
  delay: Math.random() * 8,
  duration: Math.random() * 12 + 10,
  opacity: Math.random() * 0.45 + 0.08,
}));

export default function Hero() {

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative pt-24 pb-12 min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: '#050816',
      }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.05]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1920&q=80')",
        }}
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-[rgba(4,8,20,0.78)]" />

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(18,37,89,0.45) 0%, rgba(5,8,22,0.7) 45%, rgba(0,0,0,0.88) 100%)',
        }}
      />

      {/* Mesh Glow */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 15% 20%, rgba(59,130,246,0.22) 0%, transparent 35%), radial-gradient(circle at 85% 30%, rgba(168,85,247,0.18) 0%, transparent 35%), radial-gradient(circle at 50% 80%, rgba(14,165,233,0.14) 0%, transparent 40%)',
        }}
      />

      {/* Floating particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            bottom: '-20px',
            background:
              'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(96,165,250,0.2) 60%, transparent 100%)',
            boxShadow: `0 0 ${p.size * 5}px rgba(96,165,250,0.35)`,
            animation: `particleRise ${p.duration}s ${p.delay}s linear infinite`,
          }}
        />
      ))}

      {/* Left Orb */}
      <div
        className="absolute -left-28 top-1/4 w-[420px] h-[420px] rounded-full blur-3xl opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.7) 0%, transparent 70%)',
        }}
      />

      {/* Right Orb */}
      <div
        className="absolute -right-24 bottom-10 w-[360px] h-[360px] rounded-full blur-3xl opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(147,51,234,0.6) 0%, transparent 70%)',
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Top Badge */}
        <div
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border mb-8 backdrop-blur-xl"
          style={{
            background: 'rgba(255,255,255,0.05)',
            borderColor: 'rgba(255,255,255,0.12)',
            animation: 'fadeUp 0.9s ease forwards',
          }}
        >
          <div className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          <span
            className="text-[11px] tracking-[0.3em] uppercase text-sky-100"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Jamshaid Corporation
          </span>
        </div>

        {/* Heading */}
        <h1
          className="text-white font-bold leading-[1.05] mb-8"
          style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 'clamp(2.5rem, 7vw, 5.8rem)',
            letterSpacing: '0.02em',
            textShadow: '0 10px 40px rgba(0,0,0,0.45)',
            animation: 'fadeUp 1s ease 0.15s both',
          }}
        >
          Building Global
          <br />
          <span
            style={{
              background:
                'linear-gradient(135deg, #60A5FA 0%, #A78BFA 50%, #E879F9 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Career Connections
          </span>
        </h1>

        {/* Divider */}
        <div
          className="mx-auto mb-8 rounded-full"
          style={{
            width: '140px',
            height: '2px',
            background:
              'linear-gradient(90deg, transparent, rgba(96,165,250,0.9), transparent)',
            animation: 'fadeUp 1s ease 0.3s both',
          }}
        />

        {/* Description */}
        <p
          className="max-w-3xl mx-auto mb-10 leading-relaxed text-[rgba(255,255,255,0.72)]"
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.35rem)',
            fontFamily: 'Cormorant Garamond, serif',
            animation: 'fadeUp 1s ease 0.45s both',
          }}
        >
          Jamshaid Corporation delivers trusted overseas employment and
          international travel solutions with professionalism, transparency,
          and a commitment to helping ambitious individuals reach new
          opportunities worldwide.
        </p>

        {/* Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{
            animation: 'fadeUp 1s ease 0.6s both',
          }}
        >
          <button
            onClick={scrollToServices}
            className="px-10 py-4 rounded-xl text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-1"
            style={{
              background:
                'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
              color: '#fff',
              boxShadow: '0 15px 40px rgba(59,130,246,0.35)',
            }}
          >
            EXPLORE SERVICES
          </button>

          <button
            onClick={scrollToContact}
            className="px-10 py-4 rounded-xl text-sm font-medium tracking-wide border transition-all duration-300 hover:-translate-y-1"
            style={{
              border: '1px solid rgba(255,255,255,0.18)',
              background: 'rgba(255,255,255,0.05)',
              color: '#fff',
              backdropFilter: 'blur(10px)',
            }}
          >
            CONTACT OUR TEAM
          </button>
        </div>

        {/* Feature Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16"
          style={{
            animation: 'fadeUp 1s ease 0.8s both',
          }}
        >
          {[
            {
              icon: Building2,
              title: 'Professional Recruitment',
              desc: 'Connecting skilled individuals with reliable international employers.',
            },
            {
              icon: Globe2,
              title: 'Worldwide Opportunities',
              desc: 'Access to overseas careers and travel support across multiple destinations.',
            },
            {
              icon: Users,
              title: 'Trusted Client Support',
              desc: 'Dedicated guidance through every stage of your overseas journey.',
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl border backdrop-blur-xl transition-all duration-300 hover:-translate-y-2"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  borderColor: 'rgba(255,255,255,0.08)',
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(59,130,246,0.18), rgba(168,85,247,0.18))',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <Icon size={26} className="text-sky-300" />
                </div>

                <h3
                  className="text-white mb-2"
                  style={{
                    fontFamily: 'Cinzel, serif',
                    fontSize: '1.05rem',
                  }}
                >
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-[rgba(255,255,255,0.58)]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Scroll Indicator */}
        <div
          className="mt-14 flex justify-center"
          style={{
            animation: 'fadeUp 1s ease 1s both',
          }}
        >
          <button
            onClick={scrollToServices}
            className="flex flex-col items-center gap-2 text-[rgba(255,255,255,0.55)] hover:text-white transition-colors"
          >
            <span className="text-[11px] tracking-[0.25em] uppercase">
              Scroll Down
            </span>
            <ChevronDown size={18} className="animate-bounce" />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes particleRise {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0;
          }

          10% {
            opacity: 1;
          }

          100% {
            transform: translateY(-120vh) scale(0.2);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}