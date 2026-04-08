import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share2, Trash2, Copy, Flag } from 'lucide-react';
import CommentsModal from './CommentsModal';

const PostCard = ({ post, onDelete, isAdmin, onLike }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes || 0);
  const [showCopyNotif, setShowCopyNotif] = useState(false);
  const [isCommentsModalOpen, setIsCommentsModalOpen] = useState(false);

  // Format timestamp
  const formatDate = (isoString) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleLike = () => {
    if (!isLiked) {
      setLikeCount(likeCount + 1);
      onLike?.(post.id);
    }
    setIsLiked(!isLiked);
  };

  const handleCopyLink = () => {
    const link = `${window.location.href}#daily-insights`;
    navigator.clipboard.writeText(link);
    setShowCopyNotif(true);
    setTimeout(() => setShowCopyNotif(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="glass-card hover-glow"
      style={{
        padding: '24px',
        marginBottom: '20px',
        background: 'rgba(15, 8, 25, 0.6)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        transition: 'all 0.3s',
      }}
    >
      {/* Header with author and actions */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'start',
          marginBottom: '16px',
          gap: '12px',
        }}
      >
        <div style={{ flex: 1 }}>
          <h3 style={{ 
            margin: 0, 
            fontSize: '1rem', 
            fontWeight: 600, 
            color: 'var(--accent)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            Dr. Shomaila&apos;s Insight
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--accent)',
                opacity: 0.7
              }}
            />
          </h3>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {formatDate(post.timestamp)}
          </p>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {isAdmin && (
            <motion.button
              whileHover={{ scale: 1.1, color: '#ff6b6b' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onDelete(post.id)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'color 0.2s',
              }}
              title="Delete post"
            >
              <Trash2 size={18} />
            </motion.button>
          )}
        </div>
      </div>

      {/* Content */}
      <p
        style={{
          margin: '0 0 16px 0',
          fontSize: '1rem',
          lineHeight: 1.6,
          color: 'var(--text-light)',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
        }}
      >
        {post.content}
      </p>

      {/* Image */}
      {post.image && (
        <motion.img
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          src={post.image}
          alt="Post image"
          style={{
            width: '100%',
            borderRadius: '12px',
            marginBottom: '16px',
            maxHeight: '400px',
            objectFit: 'cover',
            cursor: 'pointer',
            transition: 'transform 0.3s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />
      )}

      {/* Engagement metrics */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          display: 'flex',
          gap: '20px',
          paddingTop: '16px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          marginBottom: '16px',
          fontSize: '0.85rem',
          color: 'var(--text-muted)',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', gap: '20px' }}>
          <motion.span
            key={likeCount}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            style={{ 
              color: isLiked ? 'var(--accent)' : 'var(--text-muted)',
              fontWeight: isLiked ? 600 : 400,
              transition: 'color 0.2s'
            }}
          >
            {likeCount} likes
          </motion.span>
          <span>0 comments</span>
          <span>0 shares</span>
        </div>
        <motion.button
          whileHover={{ color: 'var(--accent)' }}
          onClick={handleCopyLink}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: 0,
            transition: 'color 0.2s',
          }}
          title="Copy link to post"
        >
          <Copy size={14} />
        </motion.button>
      </motion.div>

      {/* Action buttons - Premium style */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-around',
          gap: '0',
          position: 'relative',
        }}
      >
        <motion.button
          whileHover={{ backgroundColor: 'rgba(255, 162, 217, 0.15)', y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLike}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '12px 10px',
            background: 'transparent',
            border: 'none',
            color: isLiked ? 'var(--accent)' : 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '0.9rem',
            borderRadius: '8px',
            transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
            fontWeight: isLiked ? 600 : 500,
            position: 'relative',
          }}
          title="Like"
        >
          <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
          <span>Like</span>
          {isLiked && (
            <motion.div
              layoutId="likeAnimation"
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                position: 'absolute',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                pointerEvents: 'none',
              }}
            />
          )}
        </motion.button>

        <motion.button
          whileHover={{ backgroundColor: 'rgba(255, 162, 217, 0.15)', y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsCommentsModalOpen(true)}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '12px 10px',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '0.9rem',
            borderRadius: '8px',
            transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
          }}
          title="View and add comments"
        >
          <MessageCircle size={18} />
          <span>Comment</span>
        </motion.button>

        <motion.button
          whileHover={{ backgroundColor: 'rgba(255, 162, 217, 0.15)', y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCopyLink}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '12px 10px',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '0.9rem',
            borderRadius: '8px',
            transition: 'all 0.3s',
          }}
          title="Share"
        >
          <Share2 size={18} />
          <span>Share</span>
        </motion.button>
      </div>

      {/* Copy notification */}
      <AnimatePresence>
        {showCopyNotif && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'absolute',
              bottom: '20px',
              right: '20px',
              background: 'var(--accent)',
              color: 'var(--primary)',
              padding: '10px 16px',
              borderRadius: '8px',
              fontSize: '0.85rem',
              fontWeight: 600,
              pointerEvents: 'none',
              zIndex: 10,
              boxShadow: '0 4px 12px rgba(255, 162, 217, 0.3)',
            }}
          >
            Link copied!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Comments Modal */}
      <CommentsModal
        isOpen={isCommentsModalOpen}
        onClose={() => setIsCommentsModalOpen(false)}
        postId={post.id}
        postAuthor="Dr. Shomaila Mumtaz"
      />
    </motion.div>
  );
};

export default PostCard;
