import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AdminModal from './AdminModal';
import LivePostCreator from './LivePostCreator';
import LivePostCard from './LivePostCard';
import PremiumDialog from './PremiumDialog';

const DailyInsights = () => {
  const [posts, setPosts] = useState([]);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletePostId, setDeletePostId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const backgroundImages = [
    'linear-gradient(135deg, rgba(20,5,50,0.4) 0%, rgba(15,8,25,0.5) 100%), url("/buddhism.jpg")',
    'linear-gradient(135deg, rgba(20,5,50,0.4) 0%, rgba(15,8,25,0.5) 100%), url("/interfaith.jpg")',
    'linear-gradient(135deg, rgba(20,5,50,0.4) 0%, rgba(15,8,25,0.5) 100%), url("/gandhara.png")',
    'linear-gradient(135deg, rgba(20,5,50,0.4) 0%, rgba(15,8,25,0.5) 100%), url("/diversity.png")',
  ];

  // Load posts from localStorage
  const loadPosts = () => {
    try {
      const saved = localStorage.getItem('daily_insights_posts');
      if (saved) {
        setPosts(JSON.parse(saved));
      }
    } catch (error) {
      console.log('[v0] Error loading posts');
    }
  };

  // Save posts to localStorage
  const savePosts = (newPosts) => {
    try {
      localStorage.setItem('daily_insights_posts', JSON.stringify(newPosts));
      setPosts(newPosts);
      // Broadcast to other tabs
      window.dispatchEvent(new CustomEvent('postsUpdated', { detail: newPosts }));
    } catch (error) {
      console.log('[v0] Error saving posts');
    }
  };

  // Load posts on mount and listen for updates from other tabs
  useEffect(() => {
    loadPosts();
    
    const handleStorageChange = () => {
      loadPosts();
    };
    
    const handlePostsUpdate = (event) => {
      setPosts(event.detail);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('postsUpdated', handlePostsUpdate);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('postsUpdated', handlePostsUpdate);
    };
  }, []);

  // Auto-rotate backgrounds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.altKey || e.metaKey) && e.key === 'a') {
        e.preventDefault();
        setIsAdminModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleAuthenticate = (password) => {
    if (password === 'admin123') {
      setIsAdmin(true);
      setIsAdminModalOpen(false);
      return true;
    }
    return false;
  };

  const handlePostCreate = (newPost) => {
    const updatedPosts = [newPost, ...posts];
    savePosts(updatedPosts);
  };

  const handleDeletePost = (postId) => {
    setDeletePostId(postId);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deletePostId) {
      const updatedPosts = posts.filter((p) => p.id !== deletePostId);
      savePosts(updatedPosts);
      setDeleteDialogOpen(false);
      setDeletePostId(null);
    }
  };

  const handleLogout = () => {
    setLogoutDialogOpen(true);
  };

  const handleConfirmLogout = () => {
    setIsAdmin(false);
    setLogoutDialogOpen(false);
  };

  const handlePostLike = (postId) => {
    const updatedPosts = posts.map(p => 
      p.id === postId ? { ...p, likes: (p.likes || 0) + 1 } : p
    );
    savePosts(updatedPosts);
  };

  const handleAddComment = (postId, comment) => {
    const updatedPosts = posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [...(p.comments || []), comment]
        };
      }
      return p;
    });
    savePosts(updatedPosts);
  };

  return (
    <section
      id="daily-insights"
      style={{
        padding: '80px 5%',
        minHeight: 'auto',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated Background Layer */}
      <motion.div
        key={currentBgIndex}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2 }}
        style={{
          position: 'absolute',
          inset: 0,
          background: backgroundImages[currentBgIndex],
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 0,
        }}
      />

      {/* Dark overlay for text readability */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(6, 2, 18, 0.65)',
          zIndex: 1,
        }}
      />

      {/* Content wrapper */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onDoubleClick={() => !isAdmin && setIsAdminModalOpen(true)}
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
              margin: '0 0 20px 0',
              fontFamily: 'Oswald, sans-serif',
              letterSpacing: '-1px',
              cursor: !isAdmin ? 'pointer' : 'default',
              userSelect: 'none',
            }}
            whileHover={!isAdmin ? { color: 'rgba(255, 162, 217, 0.8)' } : {}}
            title={!isAdmin ? 'Double-click to access admin (or Alt+A)' : undefined}
          >
            Daily <span style={{ color: 'var(--accent)' }}>Insights</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            style={{
              color: 'var(--text-muted)',
              fontSize: '1rem',
              marginBottom: '40px',
            }}
          >
            Real-time updates from Dr. Shomaila Mumtaz
          </motion.p>
        </div>

        {/* Feed Container */}
        <div
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {/* Post Creator - only show if admin */}
          {isAdmin && (
            <LivePostCreator
              onPostCreate={handlePostCreate}
              onLogout={handleLogout}
            />
          )}



          {/* Posts Feed */}
          <AnimatePresence mode="popLayout">
            {posts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  textAlign: 'center',
                  padding: '40px 20px',
                  color: 'var(--text-muted)',
                }}
              >
                No posts yet. Check back soon!
              </motion.div>
            ) : (
              posts.map((post, index) => (
                <LivePostCard
                  key={post.id}
                  post={post}
                  isAdmin={isAdmin}
                  onDelete={handleDeletePost}
                  onLike={handlePostLike}
                  onAddComment={handleAddComment}
                  index={index}
                />
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Admin Modal */}
        <AdminModal
          isOpen={isAdminModalOpen}
          onClose={() => setIsAdminModalOpen(false)}
          onAuthenticate={handleAuthenticate}
          isAuthenticated={isAdmin}
        />

        {/* Premium Dialogs */}
        <PremiumDialog
          isOpen={logoutDialogOpen}
          title="Logout"
          message="Are you sure you want to logout? You'll need to enter the password again to create posts."
          onConfirm={handleConfirmLogout}
          onCancel={() => setLogoutDialogOpen(false)}
          type="logout"
        />

        <PremiumDialog
          isOpen={deleteDialogOpen}
          title="Delete Post"
          message="This post will be permanently deleted. This action cannot be undone."
          onConfirm={handleConfirmDelete}
          onCancel={() => {
            setDeleteDialogOpen(false);
            setDeletePostId(null);
          }}
          type="delete"
        />
      </div>
    </section>
  );
};

export default DailyInsights;
