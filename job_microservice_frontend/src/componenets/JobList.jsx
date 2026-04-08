import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase, Trash2, Edit3, Plus, Search, X,
  MapPin, DollarSign, Building2, CheckCircle, AlertCircle,
  Clock, ArrowUpRight
} from 'lucide-react';
import { getAllJobs, addJob, updateJob, deleteJob } from '../api/jobApi';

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
        backdropFilter: 'blur(20px)',
        display: 'flex', alignItems: 'center', gap: '10px',
        color: type === 'success' ? '#6ee7b7' : '#fca5a5',
        fontWeight: 600, fontSize: '0.9rem', boxShadow: 'var(--shadow-md)', minWidth: '260px',
      }}
    >
      {type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
      {msg}
      <button onClick={onClose} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', opacity: 0.7 }}>
        <X size={14} />
      </button>
    </motion.div>
  );
}

/* ─── Job Card ─── */
function JobCard({ job, onDelete, onEdit, index }) {
  const fmtSalary = (v) => v ? `₹${Number(v).toLocaleString('en-IN')}` : '—';
  const colors = ['#6366f1', '#8b5cf6', '#22d3ee', '#10b981', '#f59e0b', '#ec4899'];
  const clr = colors[job.id % colors.length] || '#6366f1';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.05 }}
      layout
      className="glass-card"
      style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}
    >
      {/* Top row */}
      <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
        <div style={{
          width: 50, height: 50, borderRadius: '13px', flexShrink: 0,
          background: `linear-gradient(135deg, ${clr}25, ${clr}10)`,
          border: `1px solid ${clr}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Briefcase size={20} color={clr} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{
            fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)',
            fontFamily: "'Outfit', sans-serif", marginBottom: '6px',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{job.title}</h3>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {job.companyName && (
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '4px',
                padding: '3px 10px', borderRadius: '99px', fontSize: '0.72rem', fontWeight: 600,
                background: 'rgba(99,102,241,0.12)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.25)',
              }}>
                <Building2 size={10} /> {job.companyName}
              </span>
            )}
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '4px',
              padding: '3px 8px', borderRadius: '99px', fontSize: '0.72rem', fontWeight: 600,
              background: 'rgba(34,211,238,0.1)', color: '#67e8f9', border: '1px solid rgba(34,211,238,0.25)',
            }}>
              <Clock size={10} /> Full-time
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      {job.description && (
        <p style={{
          color: 'var(--text-secondary)', fontSize: '0.87rem', lineHeight: 1.6,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>{job.description}</p>
      )}

      {/* Meta pills */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        {job.location && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
            <MapPin size={13} color="#6366f1" /> {job.location}
          </div>
        )}
        {(job.minSalary || job.maxSalary) && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
            <DollarSign size={13} color="#10b981" />
            {fmtSalary(job.minSalary)} – {fmtSalary(job.maxSalary)}
          </div>
        )}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
        <button
          onClick={() => onEdit(job)}
          style={{
            flex: 1, padding: '9px', borderRadius: 'var(--radius-sm)',
            background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.25)',
            color: '#a5b4fc', fontSize: '0.82rem', fontWeight: 600,
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
            fontFamily: 'inherit', transition: 'all 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,102,241,0.2)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(99,102,241,0.1)'}
        >
          <Edit3 size={13} /> Edit
        </button>
        <button
          onClick={() => onDelete(job.id)}
          style={{
            padding: '9px 14px', borderRadius: 'var(--radius-sm)',
            background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
            color: '#fca5a5', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
            fontFamily: 'inherit', fontSize: '0.82rem', fontWeight: 600, transition: 'all 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.2)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
        >
          <Trash2 size={13} />
        </button>
      </div>
    </motion.div>
  );
}

/* ─── Modal ─── */
function JobModal({ onClose, onSave, editing }) {
  const init = { title: '', description: '', minSalary: '', maxSalary: '', location: '', companyId: '' };
  const [form, setForm] = useState(editing
    ? { title: editing.title || '', description: editing.description || '', minSalary: editing.minSalary || '', maxSalary: editing.maxSalary || '', location: editing.location || '', companyId: editing.companyId || '' }
    : init
  );
  const [loading, setLoading] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const fields = [
    { key: 'title', label: 'Job Title *', placeholder: 'e.g. Senior Software Engineer', required: true },
    { key: 'description', label: 'Description', placeholder: 'Role responsibilities and requirements...', multiline: true },
    { key: 'location', label: 'Location', placeholder: 'e.g. Bengaluru, Remote' },
    { key: 'minSalary', label: 'Min Salary (₹)', placeholder: '500000', type: 'number' },
    { key: 'maxSalary', label: 'Max Salary (₹)', placeholder: '1200000', type: 'number' },
    { key: 'companyId', label: 'Company ID *', placeholder: 'e.g. 1', type: 'number', required: true },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSave(form);
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px',
        overflowY: 'auto',
      }}
    >
      <motion.div
        initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '520px',
          background: 'var(--bg-card)', border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-xl)', padding: '36px', boxShadow: 'var(--shadow-lg)',
          margin: 'auto',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '1.5rem', color: 'var(--text-primary)' }}>
            {editing ? 'Edit Job' : 'Post a Job'}
          </h2>
          <button onClick={onClose} style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-default)', borderRadius: '8px', width: 36, height: 36, cursor: 'pointer', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            {fields.map(f => (
              <div key={f.key} style={{ gridColumn: f.multiline || f.key === 'title' || f.key === 'description' ? '1 / -1' : 'auto' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '5px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  {f.label}
                </label>
                {f.multiline ? (
                  <textarea
                    value={form[f.key]} onChange={e => set(f.key, e.target.value)}
                    placeholder={f.placeholder} rows={3}
                    style={{
                      width: '100%', padding: '11px 13px', borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-glass)', border: '1px solid var(--border-default)',
                      color: 'var(--text-primary)', fontSize: '0.9rem', fontFamily: 'inherit',
                      outline: 'none', resize: 'vertical', lineHeight: 1.6, boxSizing: 'border-box',
                    }}
                    onFocus={e => e.target.style.borderColor = 'var(--accent-violet)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border-default)'}
                  />
                ) : (
                  <input
                    type={f.type || 'text'} value={form[f.key]} onChange={e => set(f.key, e.target.value)}
                    placeholder={f.placeholder} required={f.required}
                    style={{
                      width: '100%', padding: '11px 13px', borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-glass)', border: '1px solid var(--border-default)',
                      color: 'var(--text-primary)', fontSize: '0.9rem', fontFamily: 'inherit',
                      outline: 'none', boxSizing: 'border-box',
                    }}
                    onFocus={e => e.target.style.borderColor = 'var(--accent-violet)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border-default)'}
                  />
                )}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
            <button type="button" onClick={onClose} className="btn-outline" style={{ flex: 1 }}>Cancel</button>
            <button type="submit" className="btn-primary" style={{ flex: 1 }} disabled={loading}>
              {loading ? '...' : (editing ? 'Save Changes' : 'Post Job')}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

/* ─── MAIN ─── */
export default function JobMS() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchJobs(); }, []);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await getAllJobs();
      const formatted = res.data
        .filter(item => item.job && item.company)
        .map(item => ({ ...item.job, companyName: item.company.name || 'Unknown Company' }));
      setJobs(formatted);
    } catch { showToast('Failed to load jobs', 'error'); }
    finally { setLoading(false); }
  };

  const showToast = (msg, type = 'success') => setToast({ msg, type });

  const handleSave = async (data) => {
    try {
      if (editing) { await updateJob(editing.id, data); showToast('Job updated!'); }
      else { await addJob(data); showToast('Job posted successfully!'); }
      fetchJobs(); setShowModal(false); setEditing(null);
    } catch { showToast('Operation failed', 'error'); }
  };

  const handleDelete = async (id) => {
    try { await deleteJob(id); showToast('Job deleted'); fetchJobs(); }
    catch { showToast('Delete failed', 'error'); }
  };

  const filtered = jobs.filter(j =>
    j.title?.toLowerCase().includes(search.toLowerCase()) ||
    j.companyName?.toLowerCase().includes(search.toLowerCase()) ||
    j.location?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ minHeight: '100vh', paddingTop: '88px', paddingBottom: '60px', position: 'relative' }}>
      <div className="orb orb-2" style={{ opacity: 0.12 }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '24px', marginBottom: '40px', flexWrap: 'wrap' }}
        >
          <div>
            <span className="section-label"><Briefcase size={12} /> Job Board</span>
            <h1 className="section-title" style={{ marginTop: '12px' }}>
              Open <span className="gradient-text">Positions</span>
            </h1>
            <p className="section-subtitle">Discover your next career opportunity from our curated listings.</p>
          </div>
          <button className="btn-primary" onClick={() => { setEditing(null); setShowModal(true); }} style={{ alignSelf: 'flex-end', whiteSpace: 'nowrap' }}>
            <Plus size={16} /> Post a Job
          </button>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            padding: '12px 18px',
            background: 'var(--bg-glass)', border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-lg)', backdropFilter: 'blur(20px)', marginBottom: '32px',
          }}
        >
          <Search size={18} color="var(--text-muted)" />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by title, company, or location..."
            style={{ flex: 1, background: 'none', border: 'none', outline: 'none', color: 'var(--text-primary)', fontSize: '0.95rem', fontFamily: 'inherit' }}
          />
          {search && <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={16} /></button>}
        </motion.div>

        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '20px' }}>
          {filtered.length} {filtered.length === 1 ? 'position' : 'positions'} found
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)' }}>Loading jobs...</div>
        ) : filtered.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)' }}>
            <Briefcase size={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
            <p style={{ fontSize: '1.05rem', fontWeight: 600 }}>No jobs found</p>
            <p style={{ fontSize: '0.88rem', marginTop: '6px' }}>Try a different search or post a new job.</p>
          </motion.div>
        ) : (
          <motion.div layout className="grid-3">
            <AnimatePresence>
              {filtered.map((j, i) => (
                <JobCard key={j.id} job={j} index={i} onDelete={handleDelete} onEdit={j => { setEditing(j); setShowModal(true); }} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {showModal && <JobModal editing={editing} onClose={() => { setShowModal(false); setEditing(null); }} onSave={handleSave} />}
      </AnimatePresence>
      <AnimatePresence>
        {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}