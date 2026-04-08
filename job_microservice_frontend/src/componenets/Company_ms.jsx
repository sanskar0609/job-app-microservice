import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Trash2, Plus, Edit3, Search, X, CheckCircle, AlertCircle } from 'lucide-react';
import {
  getAllCompanies, addCompany, updateCompany, deleteCompany,
} from '../api/companyApi';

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
        padding: '14px 20px',
        borderRadius: 'var(--radius-md)',
        background: type === 'success' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
        border: `1px solid ${type === 'success' ? 'rgba(16,185,129,0.4)' : 'rgba(239,68,68,0.4)'}`,
        backdropFilter: 'blur(20px)',
        display: 'flex', alignItems: 'center', gap: '10px',
        color: type === 'success' ? '#6ee7b7' : '#fca5a5',
        fontWeight: 600, fontSize: '0.9rem',
        boxShadow: 'var(--shadow-md)',
        minWidth: '260px',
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

/* ─── Company Card ─── */
function CompanyCard({ company, onDelete, onEdit, index }) {
  const initials = company.name?.slice(0, 2).toUpperCase() || '?';
  const colors = ['#6366f1', '#8b5cf6', '#22d3ee', '#10b981', '#f59e0b', '#ec4899'];
  const clr = colors[company.id % colors.length] || '#6366f1';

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
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '16px' }}>
        {/* Avatar */}
        <div style={{
          width: 52, height: 52, borderRadius: '14px',
          background: `linear-gradient(135deg, ${clr}30, ${clr}15)`,
          border: `1px solid ${clr}35`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: "'Outfit', sans-serif", fontWeight: 800, color: clr, fontSize: '1.1rem',
          flexShrink: 0,
        }}>{initials}</div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{
            fontWeight: 700, fontSize: '1.05rem',
            color: 'var(--text-primary)',
            fontFamily: "'Outfit', sans-serif",
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            marginBottom: '4px',
          }}>{company.name}</h3>
          <span style={{
            display: 'inline-block', padding: '3px 10px',
            borderRadius: '99px', fontSize: '0.72rem', fontWeight: 600,
            background: `${clr}15`, color: clr, border: `1px solid ${clr}30`,
          }}>ID: {company.id}</span>
        </div>
      </div>

      <p style={{
        color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6,
        marginBottom: '20px',
        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
      }}>
        {company.description || 'No description provided.'}
      </p>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          onClick={() => onEdit(company)}
          style={{
            flex: 1, padding: '9px', borderRadius: 'var(--radius-sm)',
            background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.25)',
            color: '#a5b4fc', fontSize: '0.82rem', fontWeight: 600,
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
            transition: 'all 0.2s',
            fontFamily: 'inherit',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.2)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.1)'; }}
        >
          <Edit3 size={14} /> Edit
        </button>
        <button
          onClick={() => onDelete(company.id)}
          style={{
            padding: '9px 14px', borderRadius: 'var(--radius-sm)',
            background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
            color: '#fca5a5', fontSize: '0.82rem', fontWeight: 600,
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
            transition: 'all 0.2s',
            fontFamily: 'inherit',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.2)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.1)'; }}
        >
          <Trash2 size={14} />
        </button>
      </div>
    </motion.div>
  );
}

/* ─── Form Modal ─── */
function CompanyModal({ onClose, onSave, editing }) {
  const [name, setName] = useState(editing?.name || '');
  const [description, setDescription] = useState(editing?.description || '');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    await onSave({ name: name.trim(), description: description.trim() });
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px',
      }}
    >
      <motion.div
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '480px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-xl)',
          padding: '36px',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '1.5rem', color: 'var(--text-primary)' }}>
            {editing ? 'Edit Company' : 'Add Company'}
          </h2>
          <button onClick={onClose} style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-default)', borderRadius: '8px', width: 36, height: 36, cursor: 'pointer', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            { label: 'Company Name *', value: name, onChange: setName, placeholder: 'e.g. TechCorp India Pvt Ltd' },
            { label: 'Description', value: description, onChange: setDescription, placeholder: 'Brief company overview...' },
          ].map(field => (
            <div key={field.label}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px', letterSpacing: '0.03em', textTransform: 'uppercase' }}>
                {field.label}
              </label>
              {field.label.includes('Description') ? (
                <textarea
                  value={field.value} onChange={e => field.onChange(e.target.value)}
                  placeholder={field.placeholder} rows={3}
                  style={{
                    width: '100%', padding: '12px 14px', borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-glass)', border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)', fontSize: '0.92rem', fontFamily: 'inherit',
                    outline: 'none', resize: 'vertical', lineHeight: 1.6,
                    transition: 'border-color 0.2s',
                    boxSizing: 'border-box',
                  }}
                  onFocus={e => { e.target.style.borderColor = 'var(--accent-violet)'; }}
                  onBlur={e => { e.target.style.borderColor = 'var(--border-default)'; }}
                />
              ) : (
                <input
                  value={field.value} onChange={e => field.onChange(e.target.value)}
                  placeholder={field.placeholder} required={field.label.includes('*')}
                  style={{
                    width: '100%', padding: '12px 14px', borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-glass)', border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)', fontSize: '0.92rem', fontFamily: 'inherit',
                    outline: 'none', transition: 'border-color 0.2s',
                    boxSizing: 'border-box',
                  }}
                  onFocus={e => { e.target.style.borderColor = 'var(--accent-violet)'; }}
                  onBlur={e => { e.target.style.borderColor = 'var(--border-default)'; }}
                />
              )}
            </div>
          ))}

          <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
            <button type="button" onClick={onClose} className="btn-outline" style={{ flex: 1 }}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" style={{ flex: 1 }} disabled={loading}>
              {loading ? '...' : (editing ? 'Save Changes' : 'Add Company')}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

/* ─── MAIN ─── */
export default function CompanyMS() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchCompanies(); }, []);

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const res = await getAllCompanies();
      setCompanies(res.data);
    } catch { showToast('Failed to load companies', 'error'); }
    finally { setLoading(false); }
  };

  const showToast = (msg, type = 'success') => setToast({ msg, type });

  const handleSave = async (data) => {
    try {
      if (editing) {
        await updateCompany(editing.id, data);
        showToast('Company updated successfully!');
      } else {
        await addCompany(data);
        showToast('Company added successfully!');
      }
      fetchCompanies();
      setShowModal(false);
      setEditing(null);
    } catch { showToast('Operation failed', 'error'); }
  };

  const handleDelete = async (id) => {
    try {
      await deleteCompany(id);
      showToast('Company deleted');
      fetchCompanies();
    } catch { showToast('Delete failed', 'error'); }
  };

  const filtered = companies.filter(c =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ minHeight: '100vh', paddingTop: '88px', paddingBottom: '60px' }}>
      {/* Background */}
      <div className="orb orb-1" style={{ opacity: 0.15 }} />

      <div className="container" style={{ padding: '0 24px', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '24px', marginBottom: '40px', flexWrap: 'wrap' }}
        >
          <div>
            <span className="section-label"><Building2 size={12} /> Company Directory</span>
            <h1 className="section-title" style={{ marginTop: '12px' }}>
              <span className="gradient-text">Companies</span>
            </h1>
            <p className="section-subtitle">Browse and manage all registered companies on the platform.</p>
          </div>
          <button
            className="btn-primary"
            onClick={() => { setEditing(null); setShowModal(true); }}
            style={{ alignSelf: 'flex-end', whiteSpace: 'nowrap' }}
          >
            <Plus size={16} /> Add Company
          </button>
        </motion.div>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            padding: '12px 18px',
            background: 'var(--bg-glass)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-lg)',
            backdropFilter: 'blur(20px)',
            marginBottom: '32px',
          }}
        >
          <Search size={18} color="var(--text-muted)" />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search companies by name or description..."
            style={{
              flex: 1, background: 'none', border: 'none', outline: 'none',
              color: 'var(--text-primary)', fontSize: '0.95rem', fontFamily: 'inherit',
            }}
          />
          {search && (
            <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
              <X size={16} />
            </button>
          )}
        </motion.div>

        {/* Count */}
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '20px' }}>
          {filtered.length} {filtered.length === 1 ? 'company' : 'companies'} found
        </div>

        {/* Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '1rem', animation: 'pulse 1.5s ease-in-out infinite' }}>Loading companies...</div>
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)' }}
          >
            <Building2 size={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
            <p style={{ fontSize: '1.05rem', fontWeight: 600 }}>No companies found</p>
            <p style={{ fontSize: '0.88rem', marginTop: '6px' }}>Try a different search or add a new company.</p>
          </motion.div>
        ) : (
          <motion.div layout className="grid-3">
            <AnimatePresence>
              {filtered.map((c, i) => (
                <CompanyCard
                  key={c.id} company={c} index={i}
                  onDelete={handleDelete}
                  onEdit={(company) => { setEditing(company); setShowModal(true); }}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <CompanyModal
            editing={editing}
            onClose={() => { setShowModal(false); setEditing(null); }}
            onSave={handleSave}
          />
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}
