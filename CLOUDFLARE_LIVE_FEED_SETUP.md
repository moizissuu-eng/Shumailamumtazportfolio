# Daily Insights Live Feed - Cloudflare Setup Guide

## What's New

Your Daily Insights feed is now a **real-time, shared, live feed** - not just device storage:

✅ Posts visible to ALL viewers (not just your device)
✅ Real-time updates every 3 seconds (polling)
✅ Live comment system with interactions
✅ Rich text editor (bold, italic)
✅ 50+ emoji picker
✅ Image upload support (base64 stored in KV)
✅ 3000 character limit per post
✅ Perfect modal alignment on all screens
✅ Premium Instagram/LinkedIn-style feed
✅ Works on Cloudflare Pages

---

## Architecture

**Frontend**: React + Framer Motion (no localStorage anymore)
**Backend**: Cloudflare Workers + KV Storage
**Data**: Posts, comments, likes all stored in Cloudflare KV

---

## Setup Instructions

### Step 1: Install Wrangler CLI

```bash
npm install -g wrangler
```

### Step 2: Create Cloudflare KV Namespaces

```bash
# Login to Cloudflare
wrangler login

# Create KV namespace for posts
wrangler kv:namespace create "DAILY_INSIGHTS"

# Create KV namespace for admin data
wrangler kv:namespace create "ADMIN_DATA"
```

This will output IDs like:
```
✓ Successfully created namespace with ID: abc123def456
```

### Step 3: Update wrangler.toml

Replace the placeholder IDs:

```toml
[[kv_namespaces]]
binding = "DAILY_INSIGHTS"
id = "YOUR_ID_HERE"
preview_id = "YOUR_PREVIEW_ID_HERE"

[[kv_namespaces]]
binding = "ADMIN_DATA"
id = "YOUR_ID_HERE"
preview_id = "YOUR_PREVIEW_ID_HERE"
```

### Step 4: Deploy Worker Locally (Development)

```bash
wrangler dev
```

This starts the Worker on `http://localhost:8787`
The API will be at `http://localhost:8787/api/insights`

### Step 5: Connect to Cloudflare Pages

1. Push your code to GitHub
2. Go to Cloudflare Pages
3. Create new project → Connect Git
4. Select your repository
5. Build settings:
   - Framework: None
   - Build command: `npm run build`
   - Build output: `dist` (or your build folder)

### Step 6: Add Custom Domain & Workers

In Cloudflare Pages:
1. Go to Settings → Functions
2. Routing: `/api/*` → Your Worker

---

## API Endpoints

All available at `/api/insights`:

**GET** `/api/insights`
- Fetch all posts

**POST** `/api/insights`
- Create new post
- Body: `{ content, image }`

**PUT** `/api/insights/{postId}/like`
- Like a post

**POST** `/api/insights/{postId}/comment`
- Add comment
- Body: `{ author, text }`

**DELETE** `/api/insights/{postId}`
- Delete post (admin only)

---

## Environment Variables

None required! The API auto-detects:
- Localhost: `http://localhost:8787/api/insights`
- Production: `{current-domain}/api/insights`

---

## Testing Locally

```bash
# Terminal 1: Start the Worker
wrangler dev

# Terminal 2: Start the frontend dev server
npm run dev
```

Visit: `http://localhost:5173` (or your dev port)

### Test the Live Feed:

1. Open in 2 different browser windows
2. Login (Alt+A, password: `admin123`)
3. Create a post in window 1
4. Watch it appear in window 2 within 3 seconds

---

## Production Deployment

### Option 1: Deploy Worker to Cloudflare (Recommended)

```bash
wrangler deploy
```

### Option 2: Use Cloudflare Pages Functions

Create `functions/api/insights/[[route]].js`:

```javascript
export async function onRequest(context) {
  // This routes to your Worker code
  return context.env.DAILY_INSIGHTS.fetch(context.request);
}
```

---

## Troubleshooting

**Problem**: Posts not showing up
- Check browser console for API errors
- Verify KV namespace IDs in `wrangler.toml`
- Ensure Worker is running: `wrangler dev`

**Problem**: Images not uploading
- Images are base64 encoded (can be large)
- KV has 25MB limit per value
- For production, consider using R2 object storage

**Problem**: Slow response
- KV has slight latency
- Frontend polls every 3 seconds (adjust in DailyInsights.jsx)
- Consider WebSocket for real-time (future enhancement)

**Problem**: CORS errors
- Worker already handles CORS
- Check if Worker is returning correct headers

---

## Important Files Modified

1. **src/components/DailyInsights.jsx** - Main feed component (now uses API)
2. **src/components/LivePostCreator.jsx** - Rich editor with emojis
3. **src/components/LivePostCard.jsx** - Post cards with comments
4. **src/worker.js** - Cloudflare Worker API
5. **wrangler.toml** - Worker configuration

---

## Security

⚠️ **Current Setup**:
- Password stored in frontend (change `admin123` in AdminModal.jsx)
- Anyone can add comments
- Anyone with API access can delete posts

✅ **Recommendations for Production**:
- Use JWT tokens for authentication
- Add rate limiting
- Validate uploads server-side
- Hash sensitive data
- Use R2 for images (not base64)

---

## Next Steps

1. ✅ Set up KV namespaces
2. ✅ Deploy Worker to Cloudflare
3. ✅ Connect to Pages
4. ✅ Test the live feed
5. Consider: WebSockets, R2 storage, auth tokens

---

## Support

For questions:
- Cloudflare Docs: https://developers.cloudflare.com
- Wrangler: https://github.com/cloudflare/wrangler2
- Worker Examples: https://developers.cloudflare.com/workers/examples/

Enjoy your premium live feed! 🚀
