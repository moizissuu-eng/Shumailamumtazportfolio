# Daily Insights Feature - Complete User Guide

Welcome! Your website now includes a professional Daily Insights section for sharing updates, research findings, and reflections. Here's everything you need to know.

## How to Use Daily Insights

### Step 1: Access Admin Panel
1. Scroll down to the **Daily Insights** section on your website
2. Click the **"Admin Access"** button (lock icon)
3. Enter the admin password: **admin123** (you can change this later)

### Step 2: Create Your First Post
Once logged in as admin:
1. You'll see a beautiful post creation form at the top
2. Write your message in the text area
3. (Optional) Click **"Add Image"** to upload a photo from your device
4. Click **"Post"** to publish

### Step 3: View Your Posts
- All your posts appear below the creation form in chronological order (newest first)
- Each post displays:
  - Your text content
  - Uploaded image (if any)
  - Timestamp (e.g., "5m ago", "2h ago")
  - Engagement metrics (likes, comments, shares)
  - Delete button (admin only)

## Features Explained

### Image Uploads
- Upload images directly from your device
- Images are automatically compressed for better performance
- Supported formats: JPG, PNG, WebP
- Maximum file size: 5MB
- Images are stored locally in your browser

### Admin Authentication
- Simple password-protected access
- Default password: `admin123`
- To change the password, edit `src/components/AdminModal.jsx` and change the `ADMIN_PASSWORD` variable
- Your session is saved, so you stay logged in when you revisit the site

### Post Management
- **Create**: Use the form to write new posts with images
- **Like**: Click the heart icon to like posts
- **Delete**: Only visible when logged in as admin - hover over a post and click the trash icon
- **Share/Comment**: Buttons are available (feature ready for future enhancements)

### Data Storage
- All posts are saved in your browser's local storage
- Data persists even after closing and reopening the website
- **Note**: Data is stored locally - clearing browser cache will delete posts

## Responsive Design

Your website is now fully mobile-friendly:
- Desktop: Full navigation menu with all links
- Tablet & Mobile: Hamburger menu that opens a clean mobile menu
- All text scales smoothly on any device
- Touch-friendly buttons and spacing
- Optimized images for faster loading

## Customization

### Change Admin Password
1. Open file: `src/components/AdminModal.jsx`
2. Find the line: `const ADMIN_PASSWORD = 'admin123';`
3. Replace `'admin123'` with your desired password
4. Save the file

### Customize Daily Insights Text
1. Open file: `src/components/DailyInsights.jsx`
2. Edit the title, description, and placeholder text to match your vision
3. Save and refresh

### Styling & Colors
The Daily Insights section uses your existing design system:
- Colors match your portfolio's pink accent (`#FFA2D9`)
- Typography uses your chosen fonts (Oswald & Outfit)
- Glass-morphism design matches your aesthetic

## Troubleshooting

### Posts disappear after refresh
- This means your browser cleared local storage
- Check if you have browser cache clearing on shutdown enabled

### Image not uploading
- Check file size (must be under 5MB)
- Try a different image format
- Check browser console for error messages

### Password not working
- Ensure you're typing the exact password (case-sensitive)
- Default is: `admin123`
- Refresh the page and try again

### Mobile menu not showing
- Check that you're on a device with screen width under 768px
- Try refreshing the page
- Clear browser cache if issues persist

## Technical Details

### New Components Added
- **DailyInsights.jsx** - Main section component
- **PostCreator.jsx** - Form for creating posts with image upload
- **PostCard.jsx** - Individual post display with engagement buttons
- **AdminModal.jsx** - Login modal for admin authentication

### New Hook
- **useLocalStorage.js** - Custom hook for managing browser storage

### Updated Components
- **Navbar.jsx** - Now includes mobile hamburger menu and Daily Insights link
- **App.jsx** - DailyInsights section integrated
- **index.css** - Enhanced with mobile-first responsive styles

## Browser Compatibility

Your site works on:
- Chrome/Edge (all versions)
- Firefox (all versions)
- Safari (all versions)
- Mobile browsers (iOS Safari, Chrome Mobile, etc.)

## Next Steps

1. **Test the feature**: Create a few posts with and without images
2. **Share your insights**: Start posting regularly to keep content fresh
3. **Engage**: Use the like feature to track popular posts
4. **Customize**: Change the password and styling to match your brand
5. **Monitor**: Check analytics on which posts get the most engagement

## Tips for Great Posts

- Keep posts concise but meaningful (1-2 paragraphs)
- Use high-quality images when possible
- Post regularly to keep your audience engaged
- Include relevant hashtags or links in your text
- Mix content types: research findings, reflections, announcements

---

For technical support or to customize further, consult the component files mentioned above. Enjoy sharing your insights!
