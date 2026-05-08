import { useState } from 'react';
import { MapPin, Phone, Mail, Send, Loader2, Building2 } from 'lucide-react';

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

const destinations = [
  'Saudi Arabia',
  'United Arab Emirates',
  'Qatar',
  'Oman',
  'Bahrain',
  'Malaysia',
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    profession: '',
    country: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};

    if (!form.name.trim()) e.name = 'Please enter your full name';

    if (!form.phone.trim()) {
      e.phone = 'Phone number is required';
    } else if (!/^[+]?[\d\s\-()]{7,}$/.test(form.phone)) {
      e.phone = 'Enter a valid phone number';
    }

    if (!form.profession.trim()) {
      e.profession = 'Profession is required';
    }

    if (!form.country) {
      e.country = 'Please select your preferred destination';
    }

    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const errs = validate();

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const msg = encodeURIComponent(
        `Hello Jamshaid Corporation,

Name: ${form.name}
Phone: ${form.phone}
Profession: ${form.profession}
Preferred Destination: ${form.country}
Message: ${form.message || 'N/A'}`
      );

      window.open(
        `https://wa.me/923145142929?text=${msg}`,
        '_blank'
      );

      setLoading(false);
    }, 1200);
  };

  const inputClass = (field) =>
    `w-full bg-[rgba(255,255,255,0.04)] border rounded-xl px-4 py-3 text-[#F8F4EE] text-sm placeholder-[rgba(248,244,238,0.25)] outline-none transition-all duration-300 focus:bg-[rgba(212,175,55,0.06)] ${
      errors[field]
        ? 'border-red-500/60 focus:border-red-400'
        : 'border-[rgba(212,175,55,0.18)] focus:border-[rgba(212,175,55,0.6)] focus:shadow-[0_0_20px_rgba(212,175,55,0.12)]'
    }`;

  return (
    <section
      id="contact"
      className="relative py-28 overflow-hidden bg-[#070707]"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at left bottom, rgba(16,185,129,0.15) 0%, transparent 40%)',
        }}
      />

      <div
        className="absolute top-0 right-0 w-[450px] h-[450px] opacity-10 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.6) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-[#d4af37] text-xs tracking-[0.35em] mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            CONNECT WITH US
          </p>

          <h2 className="section-heading text-white mb-5">
            Start Your{' '}
            <span className="gold-text">Global Career Journey</span>
          </h2>

          <div className="section-divider mb-6" />

          <p className="text-[rgba(248,244,238,0.55)] max-w-2xl mx-auto leading-relaxed text-base">
            Jamshaid Corporation helps professionals discover overseas
            employment opportunities with trusted guidance, transparent
            processing, and personalized support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT SIDE */}
          <div className="flex flex-col gap-6">
            {/* Contact Info */}
            <div className="glass-card p-8">
              <h3
                className="text-[#d4af37] text-sm tracking-[0.25em] mb-7"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                CONTACT DETAILS
              </h3>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(212,175,55,0.08)',
                      border: '1px solid rgba(212,175,55,0.2)',
                    }}
                  >
                    <MapPin size={17} className="text-[#d4af37]" />
                  </div>

                  <div>
                    <div className="text-[rgba(248,244,238,0.4)] text-xs tracking-[0.2em] mb-1">
                      OFFICE ADDRESS
                    </div>

                    <div className="text-[rgba(248,244,238,0.85)] text-sm leading-relaxed">
                      Office No. 9, Khurshid Palace,
                      <br />
                      1st Floor, 135 Kashmir Road,
                      <br />
                      Rawalpindi, Pakistan
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(16,185,129,0.08)',
                      border: '1px solid rgba(16,185,129,0.2)',
                    }}
                  >
                    <Phone size={17} className="text-[#10b981]" />
                  </div>

                  <div>
                    <div className="text-[rgba(248,244,238,0.4)] text-xs tracking-[0.2em] mb-1">
                      PHONE NUMBERS
                    </div>

                    <a
                      href="tel:0515565470"
                      className="block text-[rgba(248,244,238,0.85)] text-sm hover:text-[#d4af37] transition-colors"
                    >
                      051-5565470
                    </a>

                    <a
                      href="tel:+923145142929"
                      className="block text-[rgba(248,244,238,0.85)] text-sm hover:text-[#d4af37] transition-colors"
                    >
                      +92 314 5142929
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(99,102,241,0.08)',
                      border: '1px solid rgba(99,102,241,0.2)',
                    }}
                  >
                    <Mail size={17} className="text-[#6366f1]" />
                  </div>

                  <div>
                    <div className="text-[rgba(248,244,238,0.4)] text-xs tracking-[0.2em] mb-1">
                      EMAIL ADDRESS
                    </div>

                    <a
                      href="mailto:2929alirao@gmail.com"
                      className="text-[rgba(248,244,238,0.85)] text-sm hover:text-[#d4af37] transition-colors"
                    >
                      2929alirao@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="glass-card p-6">
              <h3
                className="text-[#d4af37] text-xs tracking-[0.25em] mb-5"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                SOCIAL PRESENCE
              </h3>

              <a
                href="https://www.facebook.com/p/Jamshaid-Corporation-100094361169889/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 py-4 rounded-xl transition-all duration-300 hover:-translate-y-1 group"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(212,175,55,0.15)',
                }}
              >
                <FacebookIcon
                  size={18}
                  className="text-[#d4af37] group-hover:scale-110 transition-transform"
                />

                <div>
                  <div className="text-white text-sm font-medium">
                    Jamshaid Corporation
                  </div>

                  <div className="text-[rgba(248,244,238,0.45)] text-xs">
                    Follow us on Facebook
                  </div>
                </div>
              </a>
            </div>

            {/* Office Timing */}
            <div className="glass-card p-6">
              <h3
                className="text-[#d4af37] text-xs tracking-[0.25em] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                WORKING HOURS
              </h3>

              <div className="space-y-2">
                {[
                  { day: 'Monday - Friday', time: '9:00 AM - 6:00 PM' },
                  { day: 'Saturday', time: '10:00 AM - 3:00 PM' },
                  { day: 'Sunday', time: 'Closed' },
                ].map((h) => (
                  <div
                    key={h.day}
                    className="flex justify-between items-center py-2 border-b border-[rgba(212,175,55,0.08)] last:border-0"
                  >
                    <span className="text-[rgba(248,244,238,0.5)] text-xs">
                      {h.day}
                    </span>

                    <span className="text-[rgba(248,244,238,0.82)] text-xs">
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="glass-card p-8">
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(212,175,55,0.08)',
                  border: '1px solid rgba(212,175,55,0.2)',
                }}
              >
                <Building2 size={22} className="text-[#d4af37]" />
              </div>

              <div>
                <h3
                  className="text-white text-xl font-semibold"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Request a Consultation
                </h3>

                <p className="text-[rgba(248,244,238,0.45)] text-sm">
                  Submit your information and connect instantly on WhatsApp.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 mt-8">
              {/* Name */}
              <div>
                <label className="block text-[rgba(248,244,238,0.5)] text-xs tracking-[0.2em] mb-2">
                  FULL NAME *
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass('name')}
                />

                {errors.name && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[rgba(248,244,238,0.5)] text-xs tracking-[0.2em] mb-2">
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

                {errors.phone && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Profession */}
              <div>
                <label className="block text-[rgba(248,244,238,0.5)] text-xs tracking-[0.2em] mb-2">
                  PROFESSION *
                </label>

                <input
                  type="text"
                  name="profession"
                  value={form.profession}
                  onChange={handleChange}
                  placeholder="Welder, Driver, Electrician, Engineer..."
                  className={inputClass('profession')}
                />

                {errors.profession && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.profession}
                  </p>
                )}
              </div>

              {/* Country */}
              <div>
                <label className="block text-[rgba(248,244,238,0.5)] text-xs tracking-[0.2em] mb-2">
                  PREFERRED DESTINATION *
                </label>

                <select
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className={`${inputClass('country')} appearance-none cursor-pointer`}
                >
                  <option value="" disabled>
                    Select destination
                  </option>

                  {destinations.map((c) => (
                    <option
                      key={c}
                      value={c}
                      style={{
                        background: '#111',
                        color: '#fff',
                      }}
                    >
                      {c}
                    </option>
                  ))}
                </select>

                {errors.country && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.country}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-[rgba(248,244,238,0.5)] text-xs tracking-[0.2em] mb-2">
                  ADDITIONAL MESSAGE
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your requirements..."
                  rows={4}
                  className={`${inputClass('message')} resize-none`}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="btn-gold w-full py-4 rounded-xl flex items-center justify-center gap-3 text-sm disabled:opacity-70 disabled:cursor-not-allowed mt-3"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    OPENING WHATSAPP...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    CONTINUE ON WHATSAPP
                  </>
                )}
              </button>

              <p className="text-center text-[rgba(248,244,238,0.3)] text-xs">
                Your details will be automatically added to the WhatsApp message.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}