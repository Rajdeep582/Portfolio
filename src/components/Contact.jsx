import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, GitBranch, Link, Mail, MapPin, Phone, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const socials = [
  {
    icon: GitBranch,
    label: 'GitHub',
    handle: '@Rajdeep582',
    href: 'https://github.com/Rajdeep582',
    color: '#ccd6f6',
  },
  {
    icon: Link,
    label: 'HackerRank',
    handle: '@Rajdeep_01',
    href: 'https://www.hackerrank.com/profile/Rajdeep_01',
    color: '#64ffda',
  },
  {
    icon: Mail,
    label: 'Email',
    handle: 'brajdeep029@gmail.com',
    href: 'mailto:brajdeep029@gmail.com',
    color: '#c9a96e',
  },
];

const Contact = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('success');
    setTimeout(() => setStatus(null), 5000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const inputClass = (field) =>
    `form-input w-full px-4 py-3 rounded-xl text-sm transition-all duration-400 ${
      focused === field ? 'border-gold shadow-gold/10' : 'border-white/[0.06]'
    }`;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current.children, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });

      gsap.from(leftRef.current, {
        x: -60,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: leftRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });

      gsap.from(rightRef.current, {
        x: 60,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: rightRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 overflow-hidden bg-transparent backdrop-blur-[1px]"
    >
      {/* Dynamic cinematic environment fade overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-void/80 to-transparent pointer-events-none" style={{ zIndex: 0 }} />
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-mint/20 to-transparent" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-mint/[0.03] blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="text-center mb-20">
          <span className="text-mint/60 font-mono text-xs tracking-[0.3em] uppercase mb-4 block">
            05 — Contact
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#ccd6f6] mb-5">
            Let&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint to-neon-blue">Connect</span>
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-mint/50 to-transparent mx-auto mb-5" />
          <p className="text-steel/60 max-w-xl mx-auto text-sm">
            Have a project in mind, want to collaborate, or just want to say hello? My inbox is always open.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Left */}
          <div ref={leftRef} className="lg:col-span-2 space-y-5">
            {[
              { icon: MapPin, label: 'Location', value: 'Kolkata, West Bengal, India', color: '#64ffda' },
              { icon: Phone, label: 'Phone', value: '+91 8240774887 (Only Important)', color: '#64ffda' },
              { icon: Mail, label: 'Email', value: 'brajdeep029@gmail.com', color: '#ffb7c5' },
            ].map((item) => (
              <motion.div
                key={item.label}
                className="flex items-start gap-4 glass-card p-4 rounded-xl border border-white/[0.04] glass-card-hover"
                whileHover={{ x: 4 }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: item.color + '10', border: `1px solid ${item.color}18` }}
                >
                  <item.icon size={17} style={{ color: item.color }} />
                </div>
                <div>
                  <p className="text-[10px] text-steel/40 font-mono tracking-wider mb-0.5">{item.label}</p>
                  <p className="text-sm text-[#ccd6f6]/80">{item.value}</p>
                </div>
              </motion.div>
            ))}

            <div className="pt-4">
              <p className="text-[10px] font-mono text-steel/30 uppercase tracking-[0.3em] mb-4">Find me on</p>
              <div className="space-y-2.5">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl border border-white/[0.04] transition-all duration-400 group hover:bg-white/[0.02]"
                    whileHover={{ x: 4 }}
                  >
                    <s.icon size={16} style={{ color: s.color }} />
                    <div>
                      <p className="text-xs font-medium text-steel/70 group-hover:text-[#ccd6f6] transition-colors">{s.label}</p>
                      <p className="text-[10px] text-steel/30 font-mono">{s.handle}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div ref={rightRef} className="lg:col-span-3">
            <div className="glass-card rounded-2xl p-7 lg:p-9 border border-white/[0.04]">
              <h3 className="font-display font-bold text-lg text-[#ccd6f6] mb-7">Send a Message</h3>

              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-mint/5 border border-mint/15 text-mint mb-6"
                >
                  <CheckCircle size={16} />
                  <span className="text-sm font-medium">Message sent! I&apos;ll get back to you soon.</span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-steel/40 tracking-wider mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      required
                      placeholder="John Doe"
                      className={inputClass('name')}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-steel/40 tracking-wider mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      required
                      placeholder="john@example.com"
                      className={inputClass('email')}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-steel/40 tracking-wider mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    onFocus={() => setFocused('subject')}
                    onBlur={() => setFocused(null)}
                    placeholder="Project Collaboration / Job Opportunity..."
                    className={inputClass('subject')}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-steel/40 tracking-wider mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    required
                    rows={5}
                    placeholder="Tell me about your project or just say hello..."
                    className={`${inputClass('message')} resize-none`}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-cinematic w-full py-4 rounded-xl font-black text-sm bg-gradient-to-r from-mint to-neon-blue text-void flex items-center justify-center gap-2 disabled:opacity-50 tracking-[0.15em] uppercase shadow-lg"
                  whileHover={{ 
                    scale: 1.01, 
                    boxShadow: '0 10px 40px rgba(100,255,218,0.3)',
                    filter: 'brightness(1.05)'
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  {status === 'sending' ? (
                    <>
                      <motion.div
                        className="w-4 h-4 border-2 border-void/30 border-t-void rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
