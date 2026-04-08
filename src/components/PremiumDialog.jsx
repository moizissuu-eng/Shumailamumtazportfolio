import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, LogOut, Trash2, CheckCircle2 } from 'lucide-react';

const PremiumDialog = ({ isOpen, title, message, onConfirm, onCancel, type = 'warning' }) => {
  const iconConfig = {
    warning: { Icon: AlertCircle, color: '#ffa500', bgColor: 'rgba(255, 165, 0, 0.1)' },
    logout: { Icon: LogOut, color: 'var(--accent)', bgColor: 'rgba(255, 162, 217, 0.1)' },
    delete: { Icon: Trash2, color: '#ff6b6b', bgColor: 'rgba(255, 107, 107, 0.1)' },
    success: { Icon: CheckCircle2, color: '#51cf66', bgColor: 'rgba(81, 207, 102, 0.1)' },
  };

  const { Icon, color, bgColor } = iconConfig[type] || iconConfig.warning;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onCancel}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              zIndex: 9998,
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          />

          {/* Dialog - Perfect Centering */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 400 }}
            style={{
              position: 'relative',
              zIndex: 9999,
              width: 'calc(100% - 32px)',
              maxWidth: '500px',
              borderRadius: '20px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(20, 10, 35, 0.95) 0%, rgba(15, 8, 25, 0.98) 100%)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '20px',
                padding: '40px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
              }}
            >
              {/* Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', damping: 15, stiffness: 300, delay: 0.1 }}
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: bgColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                  border: `2px solid ${color}`,
                }}
              >
                <Icon size={28} color={color} />
              </motion.div>

              {/* Title */}
              <motion.h3
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                style={{
                  margin: '0 0 12px 0',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: 'var(--text-light)',
                  textAlign: 'center',
                }}
              >
                {title}
              </motion.h3>

              {/* Message */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={{
                  margin: '0 0 30px 0',
                  fontSize: '0.95rem',
                  color: 'rgba(255, 255, 255, 0.65)',
                  textAlign: 'center',
                  lineHeight: 1.6,
                }}
              >
                {message}
              </motion.p>

              {/* Buttons */}
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onCancel}
                  style={{
                    padding: '12px 28px',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    color: 'var(--text-light)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '12px',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
                    minWidth: '110px',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                  }}
                >
                  Cancel
                </motion.button>

                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onConfirm}
                  style={{
                    padding: '12px 28px',
                    backgroundColor: color,
                    color: type === 'success' ? '#000' : 'var(--primary)',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
                    minWidth: '110px',
                    boxShadow: `0 4px 15px ${color}33`,
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.boxShadow = `0 8px 25px ${color}55`;
                    e.target.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.boxShadow = `0 4px 15px ${color}33`;
                    e.target.style.transform = 'translateY(0)';
                  }}
                >
                  {type === 'logout' ? 'Logout' : type === 'delete' ? 'Delete' : 'Confirm'}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default PremiumDialog;
