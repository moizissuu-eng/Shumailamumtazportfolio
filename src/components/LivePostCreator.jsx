import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, X, Send, Smile, Bold, Italic } from 'lucide-react';

const LivePostCreator = ({ onPostCreate, onLogout }) => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [textStyle, setTextStyle] = useState('normal');
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  const emojis = [
    '😊', '😂', '❤️', '🔥', '👍', '✨', '🎉', '😍', '💡', '🚀', '📚', '🎓',
    '🌟', '💪', '🙌', '🎯', '📈', '💼', '🎨', '🔬', '🌍', '💬', '👏', '😃',
    '🤔', '👌', '💯', '🏆', '🎭', '🌈', '⭐', '🔔', '💖', '🎪', '🎬', '📱',
    '💻', '🖥️', '⌨️', '🖱️', '📡', '🔐', '🔑', '🎓', '📖', '✏️', '📝', '🗣️',
    '👥', '🤝', '👫', '👬', '👭', '🌐', '🗺️', '🧭', '📍', '🚗', '✈️', '🌍'
  ];

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result;
        setImage(base64);
        setImagePreview(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleEmojiClick = (emoji) => {
    const textarea = textareaRef.current;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newContent = content.substring(0, start) + emoji + content.substring(end);
      setContent(newContent);
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + emoji.length;
        textarea.focus();
      }, 0);
    } else {
      setContent(content + emoji);
    }
    setShowEmojiPicker(false);
  };

  const handleApplyStyle = (style) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);

    if (!selectedText) return;

    let styledText = selectedText;
    if (style === 'bold') {
      styledText = `**${selectedText}**`;
    } else if (style === 'italic') {
      styledText = `_${selectedText}_`;
    }

    const newContent = content.substring(0, start) + styledText + content.substring(end);
    setContent(newContent);
  };

  const handlePost = () => {
    if (!content.trim()) return;

    setIsLoading(true);
    try {
      const newPost = {
        id: Date.now().toString(),
        author: 'Dr. Shomaila Mumtaz',
        content: content.trim(),
        image: image || null,
        timestamp: new Date().toISOString(),
        likes: 0,
        comments: [],
      };

      onPostCreate(newPost);
      setContent('');
      setImage(null);
      setImagePreview(null);
      setTextStyle('normal');
    } catch (error) {
      console.log('[v0] Error posting:', error);
    }
    setIsLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        borderRadius: '16px',
        background: 'rgba(20, 10, 35, 0.6)',
        border: '1px solid rgba(255, 162, 217, 0.2)',
        padding: '24px',
        marginBottom: '30px',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px',
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: '1rem',
            fontWeight: 600,
            color: 'var(--accent)',
          }}
        >
          Create Post
        </h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onLogout}
          style={{
            background: 'rgba(255, 100, 100, 0.2)',
            border: '1px solid rgba(255, 100, 100, 0.3)',
            color: '#ff6464',
            padding: '8px 16px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '0.85rem',
            fontWeight: 500,
            transition: 'all 0.3s',
          }}
        >
          Logout
        </motion.button>
      </div>

      {/* Textarea with label */}
      <div style={{ position: 'relative', marginBottom: '12px' }}>
        <label
          style={{
            display: 'block',
            fontSize: '0.85rem',
            fontWeight: 500,
            color: 'var(--text-muted)',
            marginBottom: '8px',
            letterSpacing: '0.5px',
          }}
        >
          What&apos;s on your mind? (Max 3000 characters)
        </label>
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value.slice(0, 3000))}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Share your thoughts, insights, or updates..."
          maxLength={3000}
          style={{
            width: '100%',
            minHeight: '120px',
            padding: '16px',
            backgroundColor: isFocused ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.05)',
            border: `1px solid ${isFocused ? 'var(--accent)' : 'rgba(255, 255, 255, 0.1)'}`,
            borderRadius: '12px',
            color: 'var(--text-light)',
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            lineHeight: 1.6,
            resize: 'vertical',
            outline: 'none',
            transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
            boxSizing: 'border-box',
            boxShadow: isFocused ? '0 0 20px rgba(255, 162, 217, 0.1)' : 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '12px',
            right: '16px',
            fontSize: '0.75rem',
            color: content.length > 2700 ? '#ff6b6b' : 'var(--text-muted)',
            fontWeight: content.length > 2700 ? 600 : 400,
            pointerEvents: 'none',
          }}
        >
          {content.length}/3000
        </div>
      </div>

      {/* Image Preview */}
      {imagePreview && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          style={{
            position: 'relative',
            marginBottom: '16px',
            borderRadius: '12px',
            overflow: 'hidden',
            maxHeight: '300px',
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
          }}
        >
          <img
            src={imagePreview}
            alt="Preview"
            style={{
              width: '100%',
              height: 'auto',
              maxHeight: '300px',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleRemoveImage}
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(0, 0, 0, 0.6)',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
            }}
          >
            <X size={20} />
          </motion.button>
        </motion.div>
      )}

      {/* Action buttons */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '16px',
          flexWrap: 'wrap',
          gap: '12px',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Image upload button */}
          <motion.button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              backgroundColor: 'transparent',
              border: '1px solid rgba(255, 162, 217, 0.4)',
              borderRadius: '10px',
              color: 'var(--accent)',
              fontSize: '0.9rem',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
          >
            <Image size={18} />
            Image
          </motion.button>

          {/* Bold button */}
          <motion.button
            type="button"
            onClick={() => handleApplyStyle('bold')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              padding: '0',
              backgroundColor: 'transparent',
              border: '1px solid rgba(255, 162, 217, 0.4)',
              borderRadius: '8px',
              color: 'var(--accent)',
              cursor: 'pointer',
              transition: 'all 0.3s',
              fontSize: '1rem',
              fontWeight: 'bold',
            }}
            title="Make text bold"
          >
            <Bold size={18} />
          </motion.button>

          {/* Italic button */}
          <motion.button
            type="button"
            onClick={() => handleApplyStyle('italic')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              padding: '0',
              backgroundColor: 'transparent',
              border: '1px solid rgba(255, 162, 217, 0.4)',
              borderRadius: '8px',
              color: 'var(--accent)',
              cursor: 'pointer',
              transition: 'all 0.3s',
              fontSize: '1rem',
              fontStyle: 'italic',
            }}
            title="Make text italic"
          >
            <Italic size={18} />
          </motion.button>

          {/* Emoji picker button */}
          <div style={{ position: 'relative' }}>
            <motion.button
              type="button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '40px',
                height: '40px',
                padding: '0',
                backgroundColor: 'transparent',
                border: '1px solid rgba(255, 162, 217, 0.4)',
                borderRadius: '8px',
                color: 'var(--accent)',
                cursor: 'pointer',
                transition: 'all 0.3s',
                fontSize: '1.2rem',
              }}
              title="Add emoji"
            >
              <Smile size={18} />
            </motion.button>

            {/* Emoji Picker Grid */}
            <AnimatePresence>
              {showEmojiPicker && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                  style={{
                    position: 'absolute',
                    bottom: '100%',
                    left: 0,
                    backgroundColor: 'rgba(15, 8, 25, 0.98)',
                    border: '1px solid rgba(255, 162, 217, 0.25)',
                    borderRadius: '12px',
                    padding: '12px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(6, 1fr)',
                    gap: '8px',
                    width: '300px',
                    maxHeight: '350px',
                    overflowY: 'auto',
                    zIndex: 1000,
                    marginBottom: '8px',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
                    backdropFilter: 'blur(20px)',
                  }}
                >
                  {emojis.map((emoji, index) => (
                    <motion.button
                      key={index}
                      type="button"
                      onClick={() => handleEmojiClick(emoji)}
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                      style={{
                        background: 'none',
                        border: '1px solid rgba(255, 162, 217, 0.2)',
                        borderRadius: '8px',
                        fontSize: '1.5rem',
                        padding: '6px',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {emoji}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Post button */}
        <motion.button
          type="button"
          onClick={handlePost}
          disabled={!content.trim() || isLoading}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 28px',
            backgroundColor: content.trim() && !isLoading ? 'var(--accent)' : 'rgba(255, 162, 217, 0.3)',
            color: content.trim() && !isLoading ? 'var(--primary)' : 'var(--text-muted)',
            border: 'none',
            borderRadius: '10px',
            fontSize: '0.95rem',
            fontWeight: 600,
            cursor: content.trim() && !isLoading ? 'pointer' : 'not-allowed',
            transition: 'all 0.3s',
            opacity: isLoading ? 0.7 : 1,
          }}
        >
          <Send size={18} />
          {isLoading ? 'Posting...' : 'Post'}
        </motion.button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageSelect}
        style={{ display: 'none' }}
      />
    </motion.div>
  );
};

export default LivePostCreator;
