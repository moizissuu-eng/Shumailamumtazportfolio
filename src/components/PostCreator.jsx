import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, X, Send, Smile } from 'lucide-react';

const PostCreator = ({ onPostCreate }) => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  // Popular emojis for quick access
  const emojis = [
    '😊', '😂', '❤️', '🔥', '👍', '✨', '🎉', '😍',
    '💡', '🚀', '📚', '🎓', '🌟', '💪', '🙌', '🎯',
    '📈', '💼', '🎨', '🔬', '🌍', '💬', '👏', '😃',
  ];

  // Compress image and convert to base64
  const compressImage = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Max dimensions
          const maxWidth = 800;
          const maxHeight = 800;

          if (width > height) {
            if (width > maxWidth) {
              height *= maxWidth / width;
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width *= maxHeight / height;
              height = maxHeight;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          // Convert to base64 with compression
          resolve(canvas.toDataURL('image/jpeg', 0.8));
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });
  };

  const handleImageSelect = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size must be less than 5MB');
        return;
      }

      try {
        const compressedImage = await compressImage(file);
        setImagePreview(compressedImage);
        setImage(compressedImage);
      } catch (error) {
        console.error('Error processing image:', error);
        alert('Error processing image. Please try again.');
      }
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) {
      alert('Please write something in your post');
      return;
    }

    setIsLoading(true);

    // Create post object
    const newPost = {
      id: Date.now(),
      content: content.trim(),
      image: image,
      timestamp: new Date().toISOString(),
      likes: 0,
    };

    // Call parent callback
    onPostCreate(newPost);

    // Reset form
    setContent('');
    setImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    setIsLoading(false);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass-card"
      style={{
        padding: '24px',
        marginBottom: '30px',
        background: 'rgba(15, 8, 25, 0.7)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      {/* Textarea with label */}
      <div style={{ position: 'relative', marginBottom: '8px' }}>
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
          What&apos;s on your mind?
        </label>
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Share your thoughts, insights, or updates..."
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
            bottom: '8px',
            right: '16px',
            fontSize: '0.75rem',
            color: content.length > 280 ? '#ff6b6b' : 'var(--text-muted)',
            fontWeight: content.length > 280 ? 600 : 400,
            pointerEvents: 'none',
          }}
        >
          {content.length}/300
        </div>
      </div>

      {/* Image preview */}
      {imagePreview && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          style={{
            position: 'relative',
            marginTop: '16px',
            borderRadius: '12px',
            overflow: 'hidden',
          }}
        >
          <img
            src={imagePreview}
            alt="Preview"
            style={{
              width: '100%',
              maxHeight: '300px',
              objectFit: 'cover',
              borderRadius: '12px',
              display: 'block',
            }}
          />
          <button
            type="button"
            onClick={handleRemoveImage}
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: 'rgba(0, 0, 0, 0.6)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s',
              color: 'white',
            }}
            onMouseEnter={(e) => (e.target.style.background = 'rgba(0, 0, 0, 0.8)')}
            onMouseLeave={(e) => (e.target.style.background = 'rgba(0, 0, 0, 0.6)')}
          >
            <X size={20} />
          </button>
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
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Image upload button */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              backgroundColor: 'transparent',
              border: '1px solid rgba(255, 162, 217, 0.4)',
              borderRadius: '10px',
              color: 'var(--accent)',
              fontSize: '0.95rem',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 162, 217, 0.1)';
              e.currentTarget.style.borderColor = 'var(--accent)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderColor = 'rgba(255, 162, 217, 0.4)';
            }}
          >
            <Image size={18} />
            Add Image
          </button>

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
                gap: '8px',
                padding: '10px 16px',
                backgroundColor: 'transparent',
                border: '1px solid rgba(255, 162, 217, 0.4)',
                borderRadius: '10px',
                color: 'var(--accent)',
                fontSize: '0.95rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 162, 217, 0.1)';
                e.currentTarget.style.borderColor = 'var(--accent)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.borderColor = 'rgba(255, 162, 217, 0.4)';
              }}
            >
              <Smile size={18} />
              <span style={{ display: 'none' }}>Emoji</span>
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
                    width: '280px',
                    maxHeight: '300px',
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

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageSelect}
          style={{ display: 'none' }}
        />

        {/* Submit button */}
        <button
          type="submit"
          disabled={isLoading || !content.trim()}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 24px',
            backgroundColor: content.trim() ? 'var(--accent)' : 'rgba(255, 162, 217, 0.3)',
            color: 'var(--primary)',
            border: 'none',
            borderRadius: '10px',
            fontSize: '0.95rem',
            fontWeight: 600,
            cursor: content.trim() ? 'pointer' : 'not-allowed',
            transition: 'all 0.3s',
            opacity: isLoading ? 0.7 : 1,
          }}
          onMouseEnter={(e) => {
            if (content.trim()) {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(255, 162, 217, 0.4)';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <Send size={18} />
          {isLoading ? 'Posting...' : 'Post'}
        </button>
      </div>
    </motion.form>
  );
};

export default PostCreator;
