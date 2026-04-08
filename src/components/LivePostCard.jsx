import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share2, Trash2, Copy, X, Send } from 'lucide-react';

const LivePostCard = ({ post, onDelete, isAdmin, onLike, onAddComment, index }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes || 0);
  const [showCopyNotif, setShowCopyNotif] = useState(false);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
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

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    onAddComment(post.id, {
      id: Date.now().toString(),
      author: 'You',
      text: newComment,
      timestamp: new Date().toISOString(),
    });
    setNewComment('');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{
        type: 'spring',
        damping: 20,
        stiffness: 300,
        delay: index * 0.05,
      }}
      style={{
        borderRadius: '16px',
        background: 'rgba(20, 10, 35, 0.6)',
        border: '1px solid rgba(255, 162, 217, 0.15)',
        overflow: 'hidden',
        backdropFilter: 'blur(20px)',
      }}
      whileHover={{ boxShadow: '0 8px 32px rgba(255, 162, 217, 0.1)' }}
    >
      {/* Post Header */}
      <div
        style={{
          padding: '20px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'start',
          gap: '12px',
        }}
      >
        <div style={{ flex: 1 }}>
          <h3
            style={{
              margin: 0,
              fontSize: '1rem',
              fontWeight: 600,
              color: 'var(--accent)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            {post.author}
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--accent)',
                opacity: 0.7,
              }}
            />
          </h3>
          <p
            style={{
              margin: '4px 0 0 0',
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
            }}
          >
            {formatDate(post.timestamp)}
          </p>
        </div>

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

      {/* Post Content */}
      <div style={{ padding: '20px' }}>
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

        {/* Post Image */}
        {post.image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            style={{
              borderRadius: '12px',
              overflow: 'hidden',
              marginBottom: '16px',
            }}
          >
            <img
              src={post.image}
              alt="Post"
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: '400px',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </motion.div>
        )}

        {/* Engagement Metrics */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            display: 'flex',
            gap: '20px',
            paddingTop: '12px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            marginBottom: '12px',
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', gap: '20px' }}>
            <span style={{ color: isLiked ? 'var(--accent)' : 'var(--text-muted)' }}>
              {likeCount} likes
            </span>
            <span>{post.comments?.length || 0} comments</span>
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

        {/* Action Buttons */}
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
          </motion.button>

          <motion.button
            whileHover={{ backgroundColor: 'rgba(255, 162, 217, 0.15)', y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsCommentsOpen(!isCommentsOpen)}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '12px 10px',
              background: 'transparent',
              border: 'none',
              color: isCommentsOpen ? 'var(--accent)' : 'var(--text-muted)',
              cursor: 'pointer',
              fontSize: '0.9rem',
              borderRadius: '8px',
              transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
              fontWeight: isCommentsOpen ? 600 : 500,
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
      </div>

      {/* Comments Section */}
      <AnimatePresence>
        {isCommentsOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            style={{
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '20px',
              backgroundColor: 'rgba(0, 0, 0, 0.2)',
            }}
          >
            {/* Comments List */}
            <div
              style={{
                maxHeight: '300px',
                overflowY: 'auto',
                marginBottom: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {post.comments && post.comments.length > 0 ? (
                post.comments.map((comment) => (
                  <motion.div
                    key={comment.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 }}
                    style={{
                      padding: '12px',
                      borderRadius: '8px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                    whileHover={{ background: 'rgba(255, 255, 255, 0.08)' }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'start',
                        marginBottom: '6px',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          color: 'var(--accent)',
                        }}
                      >
                        {comment.author}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {formatDate(comment.timestamp)}
                      </span>
                    </div>
                    <p
                      style={{
                        margin: '0 0 8px 0',
                        fontSize: '0.9rem',
                        lineHeight: 1.5,
                        color: 'var(--text-light)',
                      }}
                    >
                      {comment.text}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      onClick={() => {}}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        fontSize: '0.8rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: 0,
                        transition: 'color 0.2s',
                      }}
                    >
                      <Heart size={14} />
                      {comment.likes || 0}
                    </motion.button>
                  </motion.div>
                ))
              ) : (
                <p style={{ textAlign: 'center', color: 'var(--text-muted)', margin: '16px 0' }}>
                  No comments yet. Be the first!
                </p>
              )}
            </div>

            {/* Add Comment */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                placeholder="Add a comment..."
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 162, 217, 0.2)',
                  borderRadius: '8px',
                  color: 'var(--text-light)',
                  fontSize: '0.9rem',
                  outline: 'none',
                  transition: 'all 0.3s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--accent)';
                  e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 162, 217, 0.2)';
                  e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                }}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddComment}
                disabled={!newComment.trim() || isSubmittingComment}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  padding: '0',
                  backgroundColor: newComment.trim() ? 'var(--accent)' : 'rgba(255, 162, 217, 0.2)',
                  color: newComment.trim() ? 'var(--primary)' : 'var(--text-muted)',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: newComment.trim() ? 'pointer' : 'not-allowed',
                  transition: 'all 0.3s',
                }}
              >
                <Send size={18} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Copy notification */}
      <AnimatePresence>
        {showCopyNotif && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'fixed',
              bottom: '20px',
              right: '20px',
              background: 'var(--accent)',
              color: 'var(--primary)',
              padding: '12px 20px',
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
    </motion.div>
  );
};

export default LivePostCard;
