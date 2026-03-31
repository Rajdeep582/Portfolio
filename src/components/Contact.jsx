import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, GitBranch, Link, Mail, MapPin, Phone, CheckCircle, AlertCircle } from 'lucide-react';

const socials = [
  {
    icon: GitBranch,
    label: 'GitHub',
    handle: '@Rajdeep582',
    href: 'https://github.com/Rajdeep582',
    color: '#e2e8f0',
    bg: 'hover:bg-white/5',
  },
  {
    icon: Link,
    label: 'HackerRank',
    handle: '@Rajdeep_01',
    href: 'https://www.hackerrank.com/profile/Rajdeep_01',
    color: '#0ea5e9',
    bg: 'hover:bg-sky-500/5',
  },
  {
    icon: Mail,
    label: 'Email',
    handle: 'brajdeep029@gmail.com',
    href: 'mailto:brajdeep029@gmail.com',
    color: '#06ffa5',
    bg: 'hover:bg-neon-cyan/5',
  },
];

const Contact = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error'
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate async send (no backend)
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('success');
    setTimeout(() => setStatus(null), 5000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const inputClass = (field) =>
    `form-input w-full px-4 py-3 rounded-xl text-sm placeholder-slate-600 transition-all duration-300 ${
      focused === field
        ? 'border-neon-blue shadow-neon-blue/20'
        : 'border-white/5'
    }`;

  return (
    <section id="contact" ref={ref} className="relative py-24 bg-dark-800 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-pink/30 to-transparent" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-neon-purple/4 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-neon-pink font-mono text-sm tracking-widest uppercase mb-3 block">
            05. Contact
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-pink mx-auto rounded-full mb-4" />
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Have a project in mind, want to collaborate, or just want to say hello? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Info items */}
            {[
              { icon: MapPin, label: 'Location', value: 'Kolkata, West Bengal, India', color: '#00d4ff' },
              { icon: Phone, label: 'Phone', value: '+91 8240774887 (Only Important)', color: '#06ffa5' },
              { icon: Mail, label: 'Email', value: 'brajdeep029@gmail.com', color: '#8b5cf6' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-4 glass-card p-4 rounded-xl border border-white/5 group hover:border-white/10 transition-all"
                whileHover={{ x: 6 }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: item.color + '15', border: `1px solid ${item.color}30` }}
                >
                  <item.icon size={18} style={{ color: item.color }} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono mb-0.5">{item.label}</p>
                  <p className="text-sm text-slate-200 font-medium">{item.value}</p>
                </div>
              </motion.div>
            ))}

            {/* Social links */}
            <div className="pt-4">
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-4">Find me on</p>
              <div className="space-y-3">
                {socials.map((s, i) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className={`flex items-center gap-3 p-3 rounded-xl border border-white/5 transition-all duration-300 group ${s.bg}`}
                    whileHover={{ x: 6 }}
                  >
                    <s.icon size={18} style={{ color: s.color }} />
                    <div>
                      <p className="text-xs font-medium text-slate-300 group-hover:text-white">{s.label}</p>
                      <p className="text-xs text-slate-600 font-mono">{s.handle}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="glass-card rounded-2xl p-6 lg:p-8 border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-6">Send a Message</h3>

              {/* Success/Error state */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan mb-6"
                >
                  <CheckCircle size={18} />
                  <span className="text-sm font-medium">Message sent! I&apos;ll get back to you soon 🎉</span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5">Your Name *</label>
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
                    <label className="block text-xs font-mono text-slate-400 mb-1.5">Email Address *</label>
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
                  <label className="block text-xs font-mono text-slate-400 mb-1.5">Subject</label>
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
                  <label className="block text-xs font-mono text-slate-400 mb-1.5">Message *</label>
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
                  className="btn-neon w-full py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-neon-blue to-neon-purple text-dark-900 flex items-center justify-center gap-2 disabled:opacity-60"
                  whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(0,212,255,0.4)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  {status === 'sending' ? (
                    <>
                      <motion.div
                        className="w-4 h-4 border-2 border-dark-900/30 border-t-dark-900 rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
