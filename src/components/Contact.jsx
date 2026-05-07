import { useState } from 'react';
import { MapPin, Phone, Mail, Send, Loader2 } from 'lucide-react';

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}
function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}

const gulfCountries = ['UAE', 'Saudi Arabia', 'Qatar', 'Oman'];

export default function Contact() {
  const [form, setForm] = useState({
    name: '', phone: '', profession: '', country: '', message: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    else if (!/^[+]?[\d\s\-()]{7,}$/.test(form.phone)) e.phone = 'Enter a valid phone number';
    if (!form.profession.trim()) e.profession = 'Profession is required';
    if (!form.country) e.country = 'Please select a Gulf country';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    setTimeout(() => {
      const msg = encodeURIComponent(
        `Hello Yaj Gulf OEP,\n\nName: ${form.name}\nPhone: ${form.phone}\nProfession: ${form.profession}\nPreferred Gulf Country: ${form.country}\nMessage: ${form.message || 'N/A'}`
      );
      window.open(`https://wa.me/923398544444?text=${msg}`, '_blank');
      setLoading(false);
    }, 1200);
  };

  const inputClass = (field) =>
    `w-full bg-[rgba(255,255,255,0.04)] border rounded-lg px-4 py-3 text-[#F8F4EE] text-sm placeholder-[rgba(248,244,238,0.25)] outline-none transition-all duration-300 focus:bg-[rgba(201,168,76,0.06)] ${
      errors[field]
        ? 'border-red-500/60 focus:border-red-400'
        : 'border-[rgba(201,168,76,0.2)] focus:border-[rgba(201,168,76,0.6)] focus:shadow-[0_0_15px_rgba(201,168,76,0.1)]'
    }`;

  return (
    <section id="contact" className="relative py-28 overflow-hidden bg-[#080C10]">
      {/* BG */}
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 60% 60% at 0% 100%, rgba(13,59,46,0.2) 0%, transparent 60%)' }} />
      <div className="glow-orb w-80 h-80 top-0 right-0 opacity-10"
        style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.5) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#C9A84C] text-xs tracking-[0.3em] mb-4" style={{ fontFamily: 'Cinzel, serif' }}>
            GET IN TOUCH
          </p>
          <h2 className="section-heading text-white mb-4">
            The <span className="gold-text">Consultation Lounge</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-[rgba(248,244,238,0.55)] max-w-xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem' }}>
            Speak with our expert advisors and begin your Gulf employment journey today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left – Contact Info */}
          <div className="flex flex-col gap-6">
            <div className="glass-card p-8">
              <h3 className="text-[#C9A84C] text-sm tracking-widest mb-6" style={{ fontFamily: 'Cinzel, serif' }}>
                REACH US DIRECTLY
              </h3>

              <div className="space-y-5">
                {/* Address */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center"
                    style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}>
                    <MapPin size={16} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <div className="text-[rgba(248,244,238,0.4)] text-xs tracking-widest mb-1" style={{ fontFamily: 'Cinzel, serif' }}>
                      OFFICE
                    </div>
                    <div className="text-[rgba(248,244,238,0.85)] text-sm leading-relaxed">
                      786 Yaj Gulf Tower, Main Murree Road<br />
                      Bhara Kahu, Islamabad
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center"
                    style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}>
                    <Phone size={16} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <div className="text-[rgba(248,244,238,0.4)] text-xs tracking-widest mb-1" style={{ fontFamily: 'Cinzel, serif' }}>
                      PHONE
                    </div>
                    <a href="tel:+925123222202" className="block text-[rgba(248,244,238,0.85)] text-sm hover:text-[#C9A84C] transition-colors">
                      +92 51-2322202
                    </a>
                    <a href="tel:+923398544444" className="block text-[rgba(248,244,238,0.85)] text-sm hover:text-[#C9A84C] transition-colors">
                      +92 339-8544444
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center"
                    style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}>
                    <Mail size={16} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <div className="text-[rgba(248,244,238,0.4)] text-xs tracking-widest mb-1" style={{ fontFamily: 'Cinzel, serif' }}>
                      EMAIL
                    </div>
                    <a href="mailto:yajgulf@gmail.com" className="text-[rgba(248,244,238,0.85)] text-sm hover:text-[#C9A84C] transition-colors">
                      yajgulf@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="glass-card p-6">
              <h3 className="text-[#C9A84C] text-xs tracking-widest mb-5" style={{ fontFamily: 'Cinzel, serif' }}>
                FOLLOW US
              </h3>
              <div className="flex gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 flex-1 px-4 py-3 rounded-lg transition-all duration-300 hover:-translate-y-1 group"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,76,0.15)' }}
                >
                  <FacebookIcon size={18} className="text-[#C9A84C] group-hover:scale-110 transition-transform" />
                  <span className="text-[rgba(248,244,238,0.7)] text-sm group-hover:text-white transition-colors">
                    Facebook
                  </span>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 flex-1 px-4 py-3 rounded-lg transition-all duration-300 hover:-translate-y-1 group"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,76,0.15)' }}
                >
                  <InstagramIcon size={18} className="text-[#C9A84C] group-hover:scale-110 transition-transform" />
                  <span className="text-[rgba(248,244,238,0.7)] text-sm group-hover:text-white transition-colors">
                    Instagram
                  </span>
                </a>
              </div>
            </div>

            {/* Office Hours */}
            <div className="glass-card p-6">
              <h3 className="text-[#C9A84C] text-xs tracking-widest mb-4" style={{ fontFamily: 'Cinzel, serif' }}>
                OFFICE HOURS
              </h3>
              <div className="space-y-2">
                {[
                  { day: 'Monday – Friday', time: '9:00 AM – 6:00 PM' },
                  { day: 'Saturday', time: '10:00 AM – 4:00 PM' },
                  { day: 'Sunday', time: 'Closed' },
                ].map((h) => (
                  <div key={h.day} className="flex justify-between items-center py-1.5 border-b border-[rgba(201,168,76,0.08)] last:border-0">
                    <span className="text-[rgba(248,244,238,0.5)] text-xs">{h.day}</span>
                    <span className="text-[rgba(248,244,238,0.8)] text-xs">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right – Form */}
          <div className="glass-card p-8">
            <h3 className="text-white text-lg font-semibold mb-2" style={{ fontFamily: 'Cinzel, serif' }}>
              Book a Free Consultation
            </h3>
            <p className="text-[rgba(248,244,238,0.45)] text-sm mb-7" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem' }}>
              Fill in your details and we'll connect via WhatsApp to guide you through the next steps.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-[rgba(248,244,238,0.5)] text-xs tracking-widest mb-1.5" style={{ fontFamily: 'Cinzel, serif' }}>
                  FULL NAME *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className={inputClass('name')}
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[rgba(248,244,238,0.5)] text-xs tracking-widest mb-1.5" style={{ fontFamily: 'Cinzel, serif' }}>
                  PHONE NUMBER *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+92 300 0000000"
                  className={inputClass('phone')}
                />
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* Profession */}
              <div>
                <label className="block text-[rgba(248,244,238,0.5)] text-xs tracking-widest mb-1.5" style={{ fontFamily: 'Cinzel, serif' }}>
                  PROFESSION *
                </label>
                <input
                  type="text"
                  name="profession"
                  value={form.profession}
                  onChange={handleChange}
                  placeholder="e.g. Civil Engineer, Nurse, Driver..."
                  className={inputClass('profession')}
                />
                {errors.profession && <p className="text-red-400 text-xs mt-1">{errors.profession}</p>}
              </div>

              {/* Country Select */}
              <div>
                <label className="block text-[rgba(248,244,238,0.5)] text-xs tracking-widest mb-1.5" style={{ fontFamily: 'Cinzel, serif' }}>
                  PREFERRED GULF COUNTRY *
                </label>
                <select
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className={`${inputClass('country')} appearance-none cursor-pointer`}
                  style={{ background: form.country ? 'rgba(201,168,76,0.06)' : 'rgba(255,255,255,0.04)' }}
                >
                  <option value="" disabled style={{ background: '#0D1A14' }}>Select a destination</option>
                  {gulfCountries.map((c) => (
                    <option key={c} value={c} style={{ background: '#0D1A14', color: '#F8F4EE' }}>{c}</option>
                  ))}
                </select>
                {errors.country && <p className="text-red-400 text-xs mt-1">{errors.country}</p>}
              </div>

              {/* Message */}
              <div>
                <label className="block text-[rgba(248,244,238,0.5)] text-xs tracking-widest mb-1.5" style={{ fontFamily: 'Cinzel, serif' }}>
                  MESSAGE (OPTIONAL)
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Anything you'd like us to know..."
                  rows={4}
                  className={inputClass('message') + ' resize-none'}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="btn-gold w-full py-4 rounded-lg flex items-center justify-center gap-3 text-sm disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    CONNECTING VIA WHATSAPP...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    SEND VIA WHATSAPP
                  </>
                )}
              </button>

              <p className="text-center text-[rgba(248,244,238,0.3)] text-xs">
                You'll be redirected to WhatsApp with your message pre-filled.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
