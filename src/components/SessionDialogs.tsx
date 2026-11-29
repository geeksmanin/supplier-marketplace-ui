import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, User, X } from 'lucide-react';
import { AboutApp } from '@geeksman/core-ui';

export const SessionDialogs: React.FC<{
  showProfileModal: boolean;
  setShowProfileModal: (val: boolean) => void;
  showLogoutModal: boolean;
  setShowLogoutModal: (val: boolean) => void;
  userName: string;
  appVersion: string;
  cacheId: string;
  confirmLogout: () => void;
}> = ({
  showProfileModal,
  setShowProfileModal,
  showLogoutModal,
  setShowLogoutModal,
  userName,
  appVersion,
  cacheId,
  confirmLogout,
}) => (
  <>
    <AnimatePresence>
      {showProfileModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 20000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setShowProfileModal(false)}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)' }}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
            style={{ position: 'relative', background: '#fff', width: '100%', maxWidth: '360px', borderRadius: '24px', padding: '2rem', textAlign: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.15)' }}
          >
            <button onClick={() => setShowProfileModal(false)} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer', padding: '0.25rem' }}>
              <X size={20} />
            </button>
            <div style={{ width: '64px', height: '64px', background: 'rgba(26, 86, 219, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: '#1a56db' }}>
              <User size={32} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e293b', marginBottom: '0.25rem', textTransform: 'uppercase' }}>{userName}</h3>
            <p style={{ color: '#64748b', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem' }}>Customer Portal Session</p>
            <AboutApp version={appVersion} cacheId={cacheId} style={{ marginBottom: '1.5rem' }} />
            <button
              onClick={() => { setShowProfileModal(false); setShowLogoutModal(true); }}
              style={{ width: '100%', padding: '0.85rem', borderRadius: '14px', border: 'none', background: '#ef4444', fontWeight: 800, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)' }}
            >
              <LogOut size={18} /> Logout
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>

    <AnimatePresence>
      {showLogoutModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 20000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setShowLogoutModal(false)}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)' }}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            style={{ position: 'relative', background: '#fff', width: '100%', maxWidth: '400px', borderRadius: '24px', padding: '2.5rem 2rem 2rem', textAlign: 'center', boxShadow: '0 20px 50px rgba(15, 23, 42, 0.15)', overflow: 'hidden' }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6px', background: 'linear-gradient(90deg, #ef4444, #f43f5e)' }} />
            <button onClick={() => setShowLogoutModal(false)} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '0.25rem' }}>
              <X size={18} />
            </button>
            <div style={{ width: '64px', height: '64px', background: 'linear-gradient(135deg, #fef2f2, #ffe4e6)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', color: '#ef4444' }}>
              <LogOut size={28} />
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem', fontFamily: '"Outfit", sans-serif' }}>Sure to Logout?</h3>
            <p style={{ color: '#64748b', fontSize: '0.95rem', fontWeight: 500, lineHeight: 1.5, marginBottom: '2rem', padding: '0 0.5rem' }}>
              Are you sure you want to end your session? Any unsaved changes will be lost.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button onClick={() => setShowLogoutModal(false)} style={{ flex: 1, padding: '0.85rem', borderRadius: '14px', border: '1px solid #e2e8f0', background: '#fff', fontWeight: 700, color: '#475569', cursor: 'pointer', fontSize: '0.95rem' }}>
                Cancel
              </button>
              <button onClick={confirmLogout} style={{ flex: 1, padding: '0.85rem', borderRadius: '14px', border: 'none', background: 'linear-gradient(135deg, #ef4444, #dc2626)', fontWeight: 700, color: '#fff', cursor: 'pointer', fontSize: '0.95rem' }}>
                Yes, Logout
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  </>
);
