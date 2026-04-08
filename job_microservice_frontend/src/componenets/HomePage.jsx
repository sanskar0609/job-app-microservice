import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Briefcase, Building2, Star, ArrowRight, Zap,
  Globe, Shield, TrendingUp, ChevronRight, Users, Award, Clock
} from 'lucide-react';
import Scene3D from './Scene3D';
import { useTheme } from '../context/ThemeContext';

/* ──────────────────────────────────────────
   ANIMATED COUNTER
────────────────────────────────────────── */
function AnimatedCounter({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration]);

  return (
    <span ref={ref} className="gradient-text" style={{
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 900,
      fontSize: 'clamp(2rem, 5vw, 3rem)',
    }}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

/* ──────────────────────────────────────────
   FEATURE CARD
────────────────────────────────────────── */
function FeatureCard({ icon: Icon, title, desc, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="glass-card"
      style={{ padding: '32px 28px', position: 'relative', overflow: 'hidden' }}
    >
      {/* glow */}
      <div style={{
        position: 'absolute', top: -30, right: -30,
        width: 120, height: 120,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color}30, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      <div style={{
        width: 52, height: 52,
        borderRadius: '14px',
        background: `${color}18`,
        border: `1px solid ${color}35`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '20px',
      }}>
        <Icon size={24} color={color} />
      </div>

      <h3 style={{
        fontSize: '1.15rem', fontWeight: 700,
        color: 'var(--text-primary)',
        marginBottom: '10px',
        fontFamily: "'Outfit', sans-serif",
      }}>{title}</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>{desc}</p>
    </motion.div>
  );
}

/* ──────────────────────────────────────────
   JOB CATEGORY CARD
────────────────────────────────────────── */
function CategoryCard({ label, count, icon: Icon, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.05, y: -4 }}
      style={{
        padding: '28px 24px',
        borderRadius: 'var(--radius-lg)',
        background: `linear-gradient(135deg, ${color}12, ${color}06)`,
        border: `1px solid ${color}25`,
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
      }}
    >
      <div style={{
        width: 48, height: 48,
        borderRadius: '12px',
        background: `${color}20`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <Icon size={22} color={color} />
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', fontFamily: "'Outfit', sans-serif" }}>
          {label}
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{count} open roles</div>
      </div>
      <ChevronRight size={18} color={color} style={{ marginLeft: 'auto', opacity: 0.6 }} />
    </motion.div>
  );
}

/* ──────────────────────────────────────────
   TESTIMONIAL CARD
────────────────────────────────────────── */
function TestimonialCard({ name, role, company, text, rating, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="glass-card"
      style={{ padding: '28px 24px' }}
    >
      <div className="stars" style={{ marginBottom: '14px' }}>
        {[...Array(5)].map((_, i) => (
          <span key={i} style={{ color: i < rating ? '#f59e0b' : '#374151', fontSize: '16px' }}>★</span>
        ))}
      </div>
      <p style={{
        color: 'var(--text-secondary)', fontSize: '0.92rem',
        lineHeight: 1.7, marginBottom: '20px',
        fontStyle: 'italic',
      }}>"{text}"</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: 42, height: 42, borderRadius: '50%',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1rem', fontWeight: 700, color: '#fff',
          flexShrink: 0,
        }}>
          {name[0]}
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{name}</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{role} · {company}</div>
        </div>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────
   STEP CARD
────────────────────────────────────────── */
function StepCard({ step, title, desc, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}
    >
      <div style={{
        width: 48, height: 48,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontWeight: 800, fontSize: '1.1rem',
        flexShrink: 0,
        boxShadow: '0 0 20px rgba(99,102,241,0.4)',
        fontFamily: "'Outfit', sans-serif",
      }}>{step}</div>
      <div>
        <h3 style={{
          fontWeight: 700, fontSize: '1.1rem',
          color: 'var(--text-primary)', marginBottom: '6px',
          fontFamily: "'Outfit', sans-serif",
        }}>{title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>{desc}</p>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────
   MAIN HOME PAGE
────────────────────────────────────────── */
export default function HomePage() {
  const { theme } = useTheme();

  return (
    <div style={{ paddingTop: '64px' }}>
      {/* ══════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════ */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '0 24px',
      }}>
        {/* Background orbs */}
        <div className="orb orb-1" />
        <div className="orb orb-2" />

        <div style={{
          maxWidth: '1200px', margin: '0 auto', width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '48px',
          alignItems: 'center',
        }}>
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label">
              <Zap size={12} /> AI-Powered Job Platform
            </span>

            <h1 style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 900,
              lineHeight: 1.08,
              color: 'var(--text-primary)',
              margin: '16px 0 24px',
            }}>
              Find Your{' '}
              <span className="gradient-text">Dream Job</span>
              <br />
              With Microservices
            </h1>

            <p style={{
              fontSize: '1.1rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.75,
              marginBottom: '36px',
              maxWidth: '480px',
            }}>
              A scalable, cloud-native job board built on Spring Boot microservices.
              Explore companies, browse curated jobs, and share your experience — all in one place.
            </p>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '48px' }}>
              <Link to="/jobs" className="btn-primary" style={{ textDecoration: 'none' }}>
                <Briefcase size={16} /> Explore Jobs <ArrowRight size={16} />
              </Link>
              <Link to="/companies" className="btn-outline" style={{ textDecoration: 'none' }}>
                <Building2 size={16} /> Browse Companies
              </Link>
            </div>

            {/* Mini stats */}
            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
              {[
                { label: 'Active Jobs', val: '10K+' },
                { label: 'Companies', val: '2.4K+' },
                { label: 'Hires Made', val: '50K+' },
              ].map(s => (
                <div key={s.label}>
                  <div style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 900, fontSize: '1.6rem',
                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>{s.val}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: 3D Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            style={{ height: '520px', position: 'relative' }}
          >
            <Scene3D isDark={theme === 'dark'} />

            {/* Floating badge 1 */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute', top: '15%', left: '0',
                background: 'var(--bg-glass)',
                backdropFilter: 'blur(20px)',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-md)',
                padding: '12px 18px',
                display: 'flex', alignItems: 'center', gap: '10px',
              }}
            >
              <div style={{ width: 36, height: 36, borderRadius: '10px', background: 'linear-gradient(135deg, #10b981, #059669)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <TrendingUp size={18} color="#fff" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)' }}>+2,400 Jobs Today</div>
                <div style={{ color: '#10b981', fontSize: '0.72rem', fontWeight: 600 }}>↑ 18% this week</div>
              </div>
            </motion.div>

            {/* Floating badge 2 */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              style={{
                position: 'absolute', bottom: '18%', right: '0',
                background: 'var(--bg-glass)',
                backdropFilter: 'blur(20px)',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-md)',
                padding: '12px 18px',
                display: 'flex', alignItems: 'center', gap: '10px',
              }}
            >
              <div style={{ width: 36, height: 36, borderRadius: '10px', background: 'linear-gradient(135deg, #f59e0b, #d97706)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Award size={18} color="#fff" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)' }}>Top Rated Platform</div>
                <div style={{ color: '#f59e0b', fontSize: '0.72rem', fontWeight: 600 }}>★★★★★ 4.9/5</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            position: 'absolute', bottom: 32, left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
          }}
        >
          <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{
            width: 1, height: 40,
            background: 'linear-gradient(180deg, var(--accent-violet), transparent)',
          }} />
        </motion.div>

        <style>{`
          @media (max-width: 768px) {
            #hero-grid { grid-template-columns: 1fr !important; }
            #hero-canvas { height: 320px !important; }
          }
        `}</style>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════════
          STATS SECTION
      ══════════════════════════════════════ */}
      <section className="section" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '24px',
          }}>
            {[
              { end: 10000, suffix: '+', label: 'Active Jobs', icon: Briefcase, color: '#6366f1' },
              { end: 2400, suffix: '+', label: 'Companies', icon: Building2, color: '#8b5cf6' },
              { end: 50000, suffix: '+', label: 'Hired Talent', icon: Users, color: '#22d3ee' },
              { end: 98, suffix: '%', label: 'Satisfaction Rate', icon: Star, color: '#f59e0b' },
            ].map(stat => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                style={{
                  padding: '32px 24px',
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-default)',
                  backdropFilter: 'blur(20px)',
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div style={{
                  position: 'absolute', top: -20, right: -20,
                  width: 80, height: 80,
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${stat.color}25, transparent 70%)`,
                }} />
                <stat.icon size={22} color={stat.color} style={{ margin: '0 auto 10px' }} />
                <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '6px', fontWeight: 500 }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════════
          FEATURES SECTION
      ══════════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: '60px' }}
          >
            <span className="section-label"><Zap size={12} /> Why JobSphere</span>
            <h2 className="section-title" style={{ textAlign: 'center' }}>
              Built for the <span className="gradient-text">Modern Era</span>
            </h2>
            <p className="section-subtitle" style={{ textAlign: 'center', margin: '0 auto' }}>
              Powered by Spring Boot microservices, our platform offers enterprise-grade scalability,
              real-time updates, and a seamless hiring experience.
            </p>
          </motion.div>

          <div className="grid-3">
            <FeatureCard icon={Zap} title="Real-Time Jobs" desc="Instant job posting and updates powered by event-driven microservices architecture." color="#6366f1" delay={0} />
            <FeatureCard icon={Globe} title="Global Reach" desc="Connect with top companies and candidates from around the world without barriers." color="#22d3ee" delay={0.1} />
            <FeatureCard icon={Shield} title="Secure & Private" desc="Enterprise-grade authentication and encrypted data to protect your career data." color="#ec4899" delay={0.2} />
            <FeatureCard icon={TrendingUp} title="Smart Matching" desc="Intelligent algorithms pair you with roles that match your skills and aspirations." color="#10b981" delay={0.3} />
            <FeatureCard icon={Users} title="Community Reviews" desc="Honest company reviews from real employees help you make informed decisions." color="#f59e0b" delay={0.4} />
            <FeatureCard icon={Clock} title="Quick Apply" desc="One-click applications. Get discovered faster and reduce time-to-hire significantly." color="#8b5cf6" delay={0.5} />
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════════
          JOB CATEGORIES
      ══════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ marginBottom: '48px' }}
          >
            <span className="section-label"><Briefcase size={12} /> Categories</span>
            <h2 className="section-title">
              Explore by <span className="gradient-text">Industry</span>
            </h2>
          </motion.div>

          <div className="grid-2">
            <CategoryCard label="Software Engineering" count="4,200" icon={Zap} color="#6366f1" delay={0} />
            <CategoryCard label="Product Management" count="1,800" icon={TrendingUp} color="#8b5cf6" delay={0.05} />
            <CategoryCard label="Data Science & AI" count="2,100" icon={Globe} color="#22d3ee" delay={0.1} />
            <CategoryCard label="DevOps & Infrastructure" count="980" icon={Shield} color="#10b981" delay={0.15} />
            <CategoryCard label="Design & UX" count="1,350" icon={Star} color="#ec4899" delay={0.2} />
            <CategoryCard label="Marketing & Growth" count="760" icon={Users} color="#f59e0b" delay={0.25} />
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="section-label"><Award size={12} /> Process</span>
              <h2 className="section-title">
                How It <span className="gradient-text">Works</span>
              </h2>
              <p className="section-subtitle" style={{ marginBottom: '40px' }}>
                Three simple steps to land your next opportunity or find the perfect candidate.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                <StepCard step="1" title="Browse & Discover" desc="Explore thousands of jobs and companies filtered by location, salary, and skills." delay={0} />
                <StepCard step="2" title="Apply Instantly" desc="One-click apply with your profile. No lengthy forms, no repeated data entry." delay={0.1} />
                <StepCard step="3" title="Get Hired" desc="Connect with hiring managers directly. Get feedback faster than any other platform." delay={0.2} />
              </div>
            </motion.div>

            {/* Right: decorative 3D mini canvas */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{
                height: '420px',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                border: '1px solid var(--border-default)',
                background: 'var(--bg-card)',
                position: 'relative',
              }}
            >
              <Scene3D />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1))',
                pointerEvents: 'none',
              }} />
            </motion.div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: '60px' }}
          >
            <span className="section-label"><Star size={12} /> Testimonials</span>
            <h2 className="section-title" style={{ textAlign: 'center' }}>
              Loved by <span className="gradient-text">Thousands</span>
            </h2>
          </motion.div>

          <div className="grid-3">
            <TestimonialCard name="Priya Sharma" role="Software Engineer" company="Infosys" rating={5} delay={0}
              text="Found my dream job in under a week! The platform is lightning fast and the company reviews were incredibly helpful." />
            <TestimonialCard name="Rahul Verma" role="Product Manager" company="Flipkart" rating={5} delay={0.1}
              text="The microservice architecture shows — there's zero downtime and job listings update in real-time. Truly impressive." />
            <TestimonialCard name="Ananya Patel" role="UX Designer" company="Zomato" rating={4} delay={0.2}
              text="Clean interface, smart filters, and genuine company reviews. This is how a job platform should be built." />
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════════
          CTA SECTION
      ══════════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{
              textAlign: 'center',
              padding: '80px 48px',
              borderRadius: 'var(--radius-xl)',
              background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.12), rgba(236,72,153,0.08))',
              border: '1px solid rgba(99,102,241,0.2)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div className="orb" style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '400px', height: '400px',
              background: 'radial-gradient(circle, rgba(99,102,241,0.12), transparent 70%)',
              animation: 'none',
            }} />
            <h2 style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              fontWeight: 900,
              color: 'var(--text-primary)',
              marginBottom: '20px',
              position: 'relative',
              zIndex: 1,
            }}>
              Ready to Launch Your <br /><span className="gradient-text">Next Career Move?</span>
            </h2>
            <p style={{
              color: 'var(--text-secondary)', fontSize: '1.05rem',
              marginBottom: '36px', position: 'relative', zIndex: 1,
            }}>
              Join thousands of professionals who found their dream opportunities on JobSphere.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <Link to="/jobs" className="btn-primary" style={{ textDecoration: 'none', padding: '14px 36px', fontSize: '1rem' }}>
                <Briefcase size={18} /> Browse Jobs <ArrowRight size={18} />
              </Link>
              <Link to="/companies" className="btn-outline" style={{ textDecoration: 'none', padding: '14px 36px', fontSize: '1rem' }}>
                <Building2 size={18} /> View Companies
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FOOTER
      ══════════════════════════════════════ */}
      <footer style={{
        padding: '48px 24px 32px',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-default)',
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: 32, height: 32, borderRadius: '8px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Briefcase size={14} color="#fff" />
            </div>
            <span style={{
              fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '1.1rem',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>JobSphere</span>
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
            Built with Spring Boot Microservices · © 2025 JobSphere
          </div>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy', 'Terms', 'Contact'].map(l => (
              <span key={l} style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', cursor: 'pointer' }}>{l}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
