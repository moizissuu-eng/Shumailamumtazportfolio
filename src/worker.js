// Cloudflare Worker for Daily Insights Live Feed
// This handles all post operations with real-time updates visible to all viewers

export default {
  async fetch(request, env, ctx) {
    const { pathname, searchParams } = new URL(request.url);

    // Enable CORS
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      });
    }

    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json',
    };

    try {
      // GET all posts
      if (pathname === '/api/insights' && request.method === 'GET') {
        const posts = await env.DAILY_INSIGHTS.get('posts');
        const postsList = posts ? JSON.parse(posts) : [];
        return new Response(JSON.stringify(postsList), { headers: corsHeaders });
      }

      // POST new post
      if (pathname === '/api/insights' && request.method === 'POST') {
        const newPost = await request.json();
        const posts = await env.DAILY_INSIGHTS.get('posts');
        const postsList = posts ? JSON.parse(posts) : [];
        
        const post = {
          id: Date.now().toString(),
          author: 'Dr. Shomaila Mumtaz',
          content: newPost.content,
          image: newPost.image, // Base64 image
          timestamp: new Date().toISOString(),
          likes: 0,
          comments: [],
          created: Date.now(),
        };

        postsList.unshift(post); // Add to beginning
        await env.DAILY_INSIGHTS.put('posts', JSON.stringify(postsList));
        
        return new Response(JSON.stringify(post), { headers: corsHeaders, status: 201 });
      }

      // GET single post
      if (pathname.startsWith('/api/insights/') && request.method === 'GET') {
        const postId = pathname.split('/')[3];
        const posts = await env.DAILY_INSIGHTS.get('posts');
        const postsList = posts ? JSON.parse(posts) : [];
        const post = postsList.find(p => p.id === postId);
        
        if (!post) {
          return new Response(JSON.stringify({ error: 'Post not found' }), {
            headers: corsHeaders,
            status: 404,
          });
        }

        return new Response(JSON.stringify(post), { headers: corsHeaders });
      }

      // DELETE post
      if (pathname.startsWith('/api/insights/') && request.method === 'DELETE') {
        const postId = pathname.split('/')[3];
        const posts = await env.DAILY_INSIGHTS.get('posts');
        let postsList = posts ? JSON.parse(posts) : [];
        postsList = postsList.filter(p => p.id !== postId);
        await env.DAILY_INSIGHTS.put('posts', JSON.stringify(postsList));
        
        return new Response(JSON.stringify({ success: true }), { headers: corsHeaders });
      }

      // UPDATE likes on post
      if (pathname.startsWith('/api/insights/') && pathname.includes('/like') && request.method === 'PUT') {
        const postId = pathname.split('/')[3];
        const posts = await env.DAILY_INSIGHTS.get('posts');
        let postsList = posts ? JSON.parse(posts) : [];
        
        const post = postsList.find(p => p.id === postId);
        if (post) {
          post.likes = (post.likes || 0) + 1;
          await env.DAILY_INSIGHTS.put('posts', JSON.stringify(postsList));
        }

        return new Response(JSON.stringify(post), { headers: corsHeaders });
      }

      // ADD comment to post
      if (pathname.startsWith('/api/insights/') && pathname.includes('/comment') && request.method === 'POST') {
        const postId = pathname.split('/')[3];
        const comment = await request.json();
        const posts = await env.DAILY_INSIGHTS.get('posts');
        let postsList = posts ? JSON.parse(posts) : [];
        
        const post = postsList.find(p => p.id === postId);
        if (post) {
          post.comments = post.comments || [];
          post.comments.push({
            id: Date.now().toString(),
            author: comment.author || 'Viewer',
            text: comment.text,
            timestamp: new Date().toISOString(),
            likes: 0,
          });
          await env.DAILY_INSIGHTS.put('posts', JSON.stringify(postsList));
        }

        return new Response(JSON.stringify(post), { headers: corsHeaders });
      }

      return new Response(JSON.stringify({ error: 'Not found' }), {
        headers: corsHeaders,
        status: 404,
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        headers: corsHeaders,
        status: 500,
      });
    }
  },
};
