import { MapPin, ExternalLink, Navigation } from 'lucide-react';

export default function MapSection() {
  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #050816 0%, #071120 45%, #04070F 100%)',
      }}
    >
      {/* Background Glow */}
      <div
        className="absolute -top-20 -left-24 w-[380px] h-[380px] rounded-full blur-3xl opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.6) 0%, transparent 70%)',
        }}
      />

      <div
        className="absolute bottom-0 right-0 w-[340px] h-[340px] rounded-full blur-3xl opacity-10"
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.7) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-5"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <div className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            <span
              className="text-[11px] uppercase tracking-[0.3em] text-sky-100"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Office Location
            </span>
          </div>

          <h2
            className="text-white mb-4"
            style={{
              fontFamily: 'Cinzel, serif',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 700,
            }}
          >
            Visit Our{' '}
            <span
              style={{
                background:
                  'linear-gradient(135deg, #60A5FA 0%, #A78BFA 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Corporate Office
            </span>
          </h2>

          <div
            className="mx-auto mb-6 rounded-full"
            style={{
              width: '120px',
              height: '2px',
              background:
                'linear-gradient(90deg, transparent, rgba(96,165,250,0.9), transparent)',
            }}
          />

          <p
            className="max-w-2xl mx-auto text-[rgba(255,255,255,0.65)] leading-relaxed"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.2rem',
            }}
          >
            Meet our experienced consultants and explore trusted overseas
            recruitment and travel guidance at Jamshaid Corporation.
          </p>
        </div>

        {/* Map Wrapper */}
        <div
          className="relative overflow-hidden rounded-[28px]"
          style={{
            border: '1px solid rgba(255,255,255,0.08)',
            background: 'rgba(255,255,255,0.03)',
            backdropFilter: 'blur(16px)',
            boxShadow:
              '0 20px 80px rgba(0,0,0,0.55), 0 0 60px rgba(59,130,246,0.08)',
          }}
        >
          {/* Top Gradient Border */}
          <div
            className="absolute top-0 left-0 right-0 h-px z-20"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(96,165,250,0.8), transparent)',
            }}
          />

          {/* Office Card */}
          <div
            className="absolute top-5 left-5 z-20 max-w-sm rounded-2xl p-5"
            style={{
              background: 'rgba(6,10,24,0.82)',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(18px)',
            }}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(168,85,247,0.18))',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <MapPin size={18} className="text-sky-300" />
              </div>

              <div>
                <div
                  className="text-sky-300 text-xs tracking-[0.25em] uppercase mb-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Jamshaid Corporation
                </div>

                <div className="text-[rgba(255,255,255,0.78)] text-sm leading-relaxed">
                  Office No. 9, Khurshid Palace,
                  <br />
                  1st Floor, 135 Kashmir Road,
                  <br />
                  Rawalpindi, Punjab
                </div>
              </div>
            </div>
          </div>

          {/* Open Maps Button */}
          <a
            href="https://maps.google.com/?q=33.60043853918702,73.06068499999999"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-5 right-5 z-20 flex items-center gap-2 px-5 py-3 rounded-xl transition-all duration-300 hover:-translate-y-1"
            style={{
              background: 'rgba(6,10,24,0.82)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#E2E8F0',
              backdropFilter: 'blur(16px)',
            }}
          >
            <Navigation size={15} className="text-sky-300" />
            <span
              className="text-xs tracking-[0.18em] uppercase"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Open In Maps
            </span>
            <ExternalLink size={13} className="text-sky-300" />
          </a>

          {/* Map */}
          <div
            className="w-full h-[450px] md:h-[560px]"
            style={{
              filter: 'grayscale(0.15) brightness(0.72) contrast(1.08)',
            }}
          >
            <iframe
              title="Jamshaid Corporation Location"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              style={{
                border: 0,
                display: 'block',
              }}
              src="https://www.google.com/maps?q=33.60043853918702,73.06068499999999&z=16&output=embed"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

