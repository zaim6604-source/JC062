import { MapPin, ExternalLink } from 'lucide-react';

export default function MapSection() {
  return (
    <section className="relative py-20 overflow-hidden bg-[#080C10]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-[#C9A84C] text-xs tracking-[0.3em] mb-3" style={{ fontFamily: 'Cinzel, serif' }}>
            FIND US
          </p>
          <h2 className="text-white text-2xl font-semibold mb-4" style={{ fontFamily: 'Cinzel, serif' }}>
            Visit Our <span className="gold-text">Office</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* Map Container */}
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            border: '1px solid rgba(201,168,76,0.25)',
            boxShadow: '0 0 60px rgba(201,168,76,0.08), 0 20px 60px rgba(0,0,0,0.5)',
          }}
        >
          {/* Gold frame top */}
          <div className="absolute top-0 left-0 right-0 h-px z-10"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.6), transparent)' }} />
          {/* Gold frame bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-px z-10"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.6), transparent)' }} />

          {/* Address badge */}
          <div className="absolute top-4 left-4 z-20 glass-card-dark px-4 py-3 flex items-start gap-3 max-w-xs">
            <MapPin size={16} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-[#C9A84C] text-xs tracking-widest mb-1" style={{ fontFamily: 'Cinzel, serif' }}>
                YAJ GULF OEP
              </div>
              <div className="text-[rgba(248,244,238,0.75)] text-xs leading-relaxed">
                786 Yaj Gulf Tower<br />
                Main Murree Road, Bhara Kahu<br />
                Islamabad
              </div>
            </div>
          </div>

          {/* Open in Maps link */}
          <a
            href="https://maps.google.com/?q=Bhara+Kahu,+Islamabad"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 right-4 z-20 flex items-center gap-2 px-4 py-2 rounded-lg text-xs text-[#C9A84C] hover:text-[#E8C96A] transition-colors"
            style={{
              background: 'rgba(8,12,16,0.8)',
              border: '1px solid rgba(201,168,76,0.3)',
              fontFamily: 'Cinzel, serif',
              letterSpacing: '0.1em',
              backdropFilter: 'blur(10px)',
            }}
          >
            OPEN IN MAPS
            <ExternalLink size={12} />
          </a>

          {/* Iframe */}
          <div className="w-full h-[420px] md:h-[500px]" style={{ filter: 'saturate(0.3) brightness(0.7) contrast(1.1)' }}>
            <iframe
              title="Yaj Gulf OEP Location"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13282.041834760928!2d73.2506!3d33.6844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df94e56ff80d47%3A0xc5e9dc5c7ba33ee5!2sBhara%20Kahu%2C%20Islamabad!5e0!3m2!1sen!2s!4v1704000000000"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
