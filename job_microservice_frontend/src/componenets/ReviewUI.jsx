import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Trash2, Plus, Search, X, MessageSquare, CheckCircle, AlertCircle, Building2 } from 'lucide-react';
import reviewService from '../api/reviewService';

/* ─── Toast ─── */
function Toast({ msg, type, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3500); return () => clearTimeout(t); }, [onClose]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 60, scale: 0.9 }}
      style={{
        position: 'fixed', bottom: 24, right: 24, zIndex: 9999,
        padding: '14px 20px', borderRadius: 'var(--radius-md)',
        background: type === 'success' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
        border: `1px solid ${type === 'success' ? 'rgba(16,185,129,0.4)' : 'rgba(239,68,68,0.4)'}`,
        backdropFilter: 'blur(20px)', display: 'flex', alignItems: 'center', gap: '10px',
        color: type === 'success' ? '#6ee7b7' : '#fca5a5',
        fontWeight: 600, fontSize: '0.9rem', boxShadow: 'var(--shadow-md)', minWidth: '260px',
      }}
    >
      {type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
      {msg}
      <button onClick={onClose} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', opacity: 0.7 }}><X size={14} /></button>
    </motion.div>
  );
}

/* ─── Star Picker ─── */
function StarPicker({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div style={{ display: 'flex', gap: '6px' }}>
      {[1, 2, 3, 4, 5].map(i => (
        <button
          key={i} type="button"
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(i)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: '2px',
            fontSize: '28px', lineHeight: 1,
            color: i <= (hovered || value) ? '#f59e0b' : 'var(--border-default)',
            transition: 'color 0.15s, transform 0.15s',
            transform: i <= (hovered || value) ? 'scale(1.15)' : 'scale(1)',
          }}
        >★</button>
      ))}
    </div>
  );
}

/* ─── Review Card ─── */
function ReviewCard({ review, onDelete, index }) {
  const ratingColors = { 5: '#10b981', 4: '#22d3ee', 3: '#f59e0b', 2: '#f97316', 1: '#ef4444' };
  const clr = ratingColors[review.rating] || '#6366f1';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.05 }}
      layout
      className="glass-card"
      style={{ padding: '28px 24px' }}
    >
      {/* Rating & stars */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
        <div style={{ display: 'flex', gap: '3px' }}>
          {[1, 2, 3, 4, 5].map(i => (
            <span key={i} style={{ color: i <= review.rating ? '#f59e0b' : '#1e293b', fontSize: '16px' }}>★</span>
          ))}
        </div>
        <div style={{
          padding: '4px 12px', borderRadius: '99px', fontSize: '0.78rem', fontWeight: 700,
          background: `${clr}18`, color: clr, border: `1px solid ${clr}30`,
        }}>
          {review.rating}/5
        </div>
      </div>

      <h3 style={{
        fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)',
        fontFamily: "'Outfit', sans-serif", marginBottom: '8px',
      }}>{review.title}</h3>

      <p style={{
        color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.65,
        marginBottom: '20px',
        display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
      }}>{review.description}</p>

      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: `linear-gradient(135deg, ${clr}40, ${clr}20)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.8rem', fontWeight: 700, color: clr,
          }}>
            <MessageSquare size={14} />
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Review #{review.id}</span>
        </div>
        <button
          onClick={() => onDelete(review.id)}
          style={{
            padding: '7px 12px', borderRadius: 'var(--radius-sm)',
            background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
            color: '#fca5a5', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px',
            fontFamily: 'inherit', fontSize: '0.78rem', fontWeight: 600, transition: 'all 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.2)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
        >
          <Trash2 size={13} /> Delete
        </button>
      </div>
    </motion.div>
  );
}

/* ─── MAIN ─── */
export default function ReviewUI() {
  const [companyId, setCompanyId] = useState('');
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', rating: 0 });
  const [toast, setToast] = useState(null);
  const [loadingFetch, setLoadingFetch] = useState(false);
  const [loadingAdd, setLoadingAdd] = useState(false);
  const [fetched, setFetched] = useState(false);
  const [search, setSearch] = useState('');

  const showToast = (msg, type = 'success') => setToast({ msg, type });

  const fetchReviews = async () => {
    if (!companyId) return;
    setLoadingFetch(true);
    try {
      const data = await reviewService.getReviews(companyId);
      setReviews(data);
      setFetched(true);
    } catch { showToast('Failed to fetch reviews', 'error'); }
    finally { setLoadingFetch(false); }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!companyId || !form.title || form.rating === 0) { showToast('Please fill all required fields and select a rating', 'error'); return; }
    setLoadingAdd(true);
    try {
      await reviewService.addReview(companyId, form);
      showToast('Review submitted successfully!');
      setForm({ title: '', description: '', rating: 0 });
      fetchReviews();
    } catch { showToast('Failed to add review', 'error'); }
    finally { setLoadingAdd(false); }
  };

  const handleDelete = async (id) => {
    try { await reviewService.deleteReview(id); showToast('Review deleted'); fetchReviews(); }
    catch { showToast('Delete failed', 'error'); }
  };

  const filtered = reviews.filter(r =>
    r.title?.toLowerCase().includes(search.toLowerCase()) ||
    r.description?.toLowerCase().includes(search.toLowerCase())
  );

  const avgRating = reviews.length > 0 ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;

  return (
    <div style={{ minHeight: '100vh', paddingTop: '88px', paddingBottom: '60px', position: 'relative' }}>
      <div className="orb orb-3" style={{ opacity: 0.12 }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '40px' }}>
          <span className="section-label"><Star size={12} /> Reviews Portal</span>
          <h1 className="section-title" style={{ marginTop: '12px' }}>
            Company <span className="gradient-text">Reviews</span>
          </h1>
          <p className="section-subtitle">Honest insights from real employees to help you make better career decisions.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '32px', alignItems: 'start' }}>
          {/* Left: Reviews panel */}
          <div>
            {/* Company ID lookup */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              style={{
                padding: '28px', borderRadius: 'var(--radius-xl)',
                background: 'var(--bg-glass)', border: '1px solid var(--border-default)',
                backdropFilter: 'blur(20px)', marginBottom: '24px',
              }}
            >
              <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '16px', fontFamily: "'Outfit', sans-serif" }}>
                <Building2 size={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
                Look Up Reviews
              </h3>
              <div style={{ display: 'flex', gap: '12px' }}>
                <input
                  type="number" value={companyId} onChange={e => setCompanyId(e.target.value)}
                  placeholder="Enter Company ID..."
                  onKeyDown={e => e.key === 'Enter' && fetchReviews()}
                  style={{
                    flex: 1, padding: '12px 14px', borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-glass)', border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)', fontSize: '0.92rem', fontFamily: 'inherit', outline: 'none',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--accent-violet)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border-default)'}
                />
                <button
                  onClick={fetchReviews} disabled={!companyId || loadingFetch}
                  className="btn-primary"
                  style={{ whiteSpace: 'nowrap', opacity: !companyId ? 0.5 : 1 }}
                >
                  {loadingFetch ? '...' : 'Fetch Reviews'}
                </button>
              </div>
            </motion.div>

            {/* Stats bar if reviews loaded */}
            {fetched && reviews.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                style={{
                  display: 'flex', gap: '16px', flexWrap: 'wrap',
                  marginBottom: '20px',
                }}
              >
                <div style={{
                  flex: 1, padding: '20px 24px', borderRadius: 'var(--radius-lg)',
                  background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)',
                  display: 'flex', alignItems: 'center', gap: '12px',
                }}>
                  <span style={{ fontSize: '2rem', fontWeight: 900, color: '#f59e0b', fontFamily: "'Outfit', sans-serif" }}>{avgRating}</span>
                  <div>
                    <div style={{ display: 'flex', gap: '2px', marginBottom: '4px' }}>
                      {[1, 2, 3, 4, 5].map(i => (
                        <span key={i} style={{ color: i <= Math.round(avgRating) ? '#f59e0b' : '#374151', fontSize: '14px' }}>★</span>
                      ))}
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{reviews.length} reviews</div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Search */}
            {fetched && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '10px 16px', background: 'var(--bg-glass)',
                border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)',
                backdropFilter: 'blur(20px)', marginBottom: '20px',
              }}>
                <Search size={16} color="var(--text-muted)" />
                <input
                  value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Filter reviews..."
                  style={{ flex: 1, background: 'none', border: 'none', outline: 'none', color: 'var(--text-primary)', fontSize: '0.9rem', fontFamily: 'inherit' }}
                />
                {search && <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={14} /></button>}
              </div>
            )}

            {/* Reviews grid */}
            {fetched && (
              filtered.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
                  <MessageSquare size={40} style={{ margin: '0 auto 14px', opacity: 0.3 }} />
                  <p style={{ fontWeight: 600 }}>No reviews found</p>
                </motion.div>
              ) : (
                <motion.div layout style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <AnimatePresence>
                    {filtered.map((r, i) => (
                      <ReviewCard key={r.id} review={r} index={i} onDelete={handleDelete} />
                    ))}
                  </AnimatePresence>
                </motion.div>
              )
            )}
          </div>

          {/* Right: Add Review Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            style={{
              position: 'sticky', top: '88px',
              padding: '32px 28px', borderRadius: 'var(--radius-xl)',
              background: 'var(--bg-glass)', border: '1px solid var(--border-default)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <h3 style={{
              fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-primary)',
              fontFamily: "'Outfit', sans-serif", marginBottom: '24px',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}>
              <Plus size={18} color="var(--accent-violet)" />
              Write a Review
            </h3>

            <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Rating picker */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  Rating *
                </label>
                <StarPicker value={form.rating} onChange={v => setForm(f => ({ ...f, rating: v }))} />
                {form.rating > 0 && (
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: '6px' }}>
                    {['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'][form.rating]}
                  </div>
                )}
              </div>

              {[
                { key: 'title', label: 'Review Title *', placeholder: 'e.g. Great work culture!', required: true },
                { key: 'description', label: 'Your Experience', placeholder: 'Share details about your experience at this company...', multiline: true },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    {f.label}
                  </label>
                  {f.multiline ? (
                    <textarea
                      value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                      placeholder={f.placeholder} rows={4}
                      style={{
                        width: '100%', padding: '11px 13px', borderRadius: 'var(--radius-sm)',
                        background: 'var(--bg-secondary)', border: '1px solid var(--border-default)',
                        color: 'var(--text-primary)', fontSize: '0.88rem', fontFamily: 'inherit',
                        outline: 'none', resize: 'vertical', lineHeight: 1.6, boxSizing: 'border-box',
                      }}
                      onFocus={e => e.target.style.borderColor = 'var(--accent-violet)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border-default)'}
                    />
                  ) : (
                    <input
                      value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                      placeholder={f.placeholder} required={f.required}
                      style={{
                        width: '100%', padding: '11px 13px', borderRadius: 'var(--radius-sm)',
                        background: 'var(--bg-secondary)', border: '1px solid var(--border-default)',
                        color: 'var(--text-primary)', fontSize: '0.88rem', fontFamily: 'inherit',
                        outline: 'none', boxSizing: 'border-box',
                      }}
                      onFocus={e => e.target.style.borderColor = 'var(--accent-violet)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border-default)'}
                    />
                  )}
                </div>
              ))}

              <button type="submit" className="btn-primary" disabled={loadingAdd} style={{ width: '100%', justifyContent: 'center', marginTop: '4px' }}>
                <Star size={16} /> {loadingAdd ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}