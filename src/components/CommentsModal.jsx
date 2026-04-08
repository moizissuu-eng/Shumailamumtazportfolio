import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageCircle, Heart } from 'lucide-react';

const CommentsModal = ({ isOpen, onClose, postId, postAuthor }) => {
  const [comments, setComments] = useState([
    {
      id: '1',
      author: 'Dr. Ahmed Khan',
      avatar: '👤',
      text: 'Insightful perspective! This resonates deeply with the current discourse.',
      timestamp: '2h ago',
      likes: 12,
      liked: false,
    },
    {
      id: '2',
      author: 'Sarah Williams',
      avatar: '👩‍🎓',
      text: 'Excellent research findings. Looking forward to more updates.',
      timestamp: '45m ago',
      likes: 8,
      liked: false,
    },
  ]);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollContainerRef = useRef(null);

  const handleAddComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      setIsLoading(true);
      setTimeout(() => {
        const comment = {
          id: Date.now().toString(),
          author: 'You',
          avatar: '👤',
          text: newComment,
          timestamp: 'Just now',
          likes: 0,
          liked: false,
        };
        setComments([comment, ...comments]);
        setNewComment('');
        setIsLoading(false);
        // Auto-scroll to top
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop = 0;
        }
      }, 500);
    }
  };

  const handleLikeComment = (commentId) => {
    setComments(comments.map(c => {
      if (c.id === commentId) {
        return {
          ...c,
          liked: !c.liked,
          likes: c.liked ? c.likes - 1 : c.likes + 1,
        };
      }
      return c;
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              zIndex: 9998,
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
          />

          {/* Modal - Mobile optimized */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ type: 'spring', damping: 25, stiffness: 400 }}
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 9999,
              width: 'calc(100% - 32px)',
              maxWidth: '600px',
              height: 'clamp(400px, 85vh, 90vh)',
              display: 'flex',
              flexDirection: 'column',
              borderRadius: '24px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(20, 10, 35, 0.98) 0%, rgba(15, 8, 25, 0.99) 100%)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '20px',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
              }}
            >
              {/* Header */}
              <div
                style={{
                  padding: '24px',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <MessageCircle size={24} color="var(--accent)" />
                  <h3
                    style={{
                      margin: 0,
                      fontSize: '1.2rem',
                      fontWeight: 700,
                      color: 'var(--text-light)',
                    }}
                  >
                    Comments
                  </h3>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, color: 'var(--accent)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s',
                  }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* Comments list - Instagram/LinkedIn style feed */}
              <div
                ref={scrollContainerRef}
                style={{
                  flex: 1,
                  overflowY: 'auto',
                  padding: '16px',
                  scrollBehavior: 'smooth',
                }}
                className="comments-scroll"
              >
                <AnimatePresence>
                  {comments.length > 0 ? (
                    comments.map((comment, index) => (
                      <motion.div
                        key={comment.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ delay: index * 0.05 }}
                        style={{
                          display: 'flex',
                          gap: '12px',
                          marginBottom: '12px',
                          padding: '12px',
                          borderRadius: '12px',
                          background: 'rgba(255, 255, 255, 0.03)',
                          border: '1px solid rgba(255, 255, 255, 0.08)',
                          transition: 'all 0.3s',
                        }}
                        whileHover={{ background: 'rgba(255, 255, 255, 0.06)' }}
                      >
                        {/* Avatar */}
                        <div
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            background: 'rgba(255, 162, 217, 0.15)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.2rem',
                            flexShrink: 0,
                            border: '1px solid rgba(255, 162, 217, 0.2)',
                          }}
                        >
                          {comment.avatar}
                        </div>

                        {/* Comment content */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              marginBottom: '4px',
                            }}
                          >
                            <strong
                              style={{
                                color: 'var(--text-light)',
                                fontSize: '0.9rem',
                              }}
                            >
                              {comment.author}
                            </strong>
                            <span
                              style={{
                                color: 'var(--text-muted)',
                                fontSize: '0.8rem',
                              }}
                            >
                              {comment.timestamp}
                            </span>
                          </div>
                          <p
                            style={{
                              margin: 0,
                              color: 'rgba(255, 255, 255, 0.75)',
                              fontSize: '0.9rem',
                              lineHeight: 1.5,
                              wordBreak: 'break-word',
                            }}
                          >
                            {comment.text}
                          </p>
                          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '8px' }}>
                            <motion.button
                              onClick={() => handleLikeComment(comment.id)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: comment.liked ? 'var(--accent)' : 'var(--text-muted)',
                                cursor: 'pointer',
                                fontSize: '0.8rem',
                                padding: 0,
                                transition: 'color 0.2s',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px',
                                fontWeight: comment.liked ? 600 : 400,
                              }}
                            >
                              <Heart size={14} fill={comment.liked ? 'currentColor' : 'none'} />
                              {comment.likes}
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div
                      style={{
                        textAlign: 'center',
                        padding: '40px 20px',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <p>No comments yet. Be the first to comment!</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Input section */}
              <div
                style={{
                  padding: '20px 24px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  background: 'rgba(0, 0, 0, 0.3)',
                }}
              >
                <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '12px' }}>
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    style={{
                      flex: 1,
                      padding: '12px 16px',
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      borderRadius: '12px',
                      color: 'var(--text-light)',
                      fontSize: '0.9rem',
                      outline: 'none',
                      transition: 'all 0.3s',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--accent)';
                      e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                      e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                    }}
                  />
                  <motion.button
                    type="submit"
                    disabled={!newComment.trim() || isLoading}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: newComment.trim() ? 'var(--accent)' : 'rgba(255, 162, 217, 0.3)',
                      color: newComment.trim() ? 'var(--primary)' : 'rgba(255, 162, 217, 0.5)',
                      border: 'none',
                      borderRadius: '12px',
                      cursor: newComment.trim() ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.3s',
                      minWidth: '44px',
                    }}
                  >
                    {isLoading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        <Send size={18} />
                      </motion.div>
                    ) : (
                      <Send size={18} />
                    )}
                  </motion.button>
                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CommentsModal;
