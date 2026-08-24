import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { SERVICES_DATA } from './src/data/agencyData';

dotenv.config();

const PORT = 3000;

// Dynamic Open Graph HTML Meta Tag Injector for Individual Service Pages
function injectServiceMetaTags(html: string, serviceQueryOrSlug?: string, originUrl?: string): string {
  if (!serviceQueryOrSlug) return html;

  const cleanQuery = serviceQueryOrSlug.trim().toLowerCase();
  const service = SERVICES_DATA.find(
    (s) =>
      s.id.toLowerCase() === cleanQuery ||
      (s.slug && s.slug.toLowerCase() === cleanQuery) ||
      s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === cleanQuery
  );

  if (!service) return html;

  const title = service.ogTitle || `${service.title} | Shivay Private Limited Agra`;
  const description = service.ogDescription || service.shortDesc;
  const image = service.ogImage || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop';
  const url = originUrl || `https://ais-pre-mfrriwbxo2z5vbtjncx2u6-212939145609.asia-east1.run.app/?service=${service.id}`;

  let modifiedHtml = html;

  // Replace <title>...</title>
  modifiedHtml = modifiedHtml.replace(/<title>.*?<\/title>/i, `<title>${title}</title>`);

  // Replace <meta name="description" content="..." />
  modifiedHtml = modifiedHtml.replace(
    /<meta name="description" content=".*?"/i,
    `<meta name="description" content="${description}"`
  );

  // Replace Open Graph Tags
  modifiedHtml = modifiedHtml.replace(
    /<meta property="og:title" content=".*?"/i,
    `<meta property="og:title" content="${title}"`
  );
  modifiedHtml = modifiedHtml.replace(
    /<meta property="og:description" content=".*?"/i,
    `<meta property="og:description" content="${description}"`
  );
  modifiedHtml = modifiedHtml.replace(
    /<meta property="og:image" content=".*?"/i,
    `<meta property="og:image" content="${image}"`
  );
  modifiedHtml = modifiedHtml.replace(
    /<meta property="og:url" content=".*?"/i,
    `<meta property="og:url" content="${url}"`
  );

  // Replace Twitter Card Tags
  modifiedHtml = modifiedHtml.replace(
    /<meta name="twitter:title" content=".*?"/i,
    `<meta name="twitter:title" content="${title}"`
  );
  modifiedHtml = modifiedHtml.replace(
    /<meta name="twitter:description" content=".*?"/i,
    `<meta name="twitter:description" content="${description}"`
  );
  modifiedHtml = modifiedHtml.replace(
    /<meta name="twitter:image" content=".*?"/i,
    `<meta name="twitter:image" content="${image}"`
  );

  return modifiedHtml;
}

// Lazy initialization of GoogleGenAI
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not configured');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', hasGeminiKey: Boolean(process.env.GEMINI_API_KEY) });
  });

  // Gemini AI Strategy & Scope Generator API
  app.post('/api/ai/consult', async (req, res) => {
    try {
      const { message, brandName, industry, serviceInterest, conversationHistory } = req.body;

      if (!message && !serviceInterest) {
        return res.status(400).json({ error: 'Message or service interest is required' });
      }

      const ai = getAiClient();

      const systemInstruction = `You are "Shivay AI", the elite digital strategist and senior creative consultant for SHIVAY PRIVATE LIMITED (incorporated in Agra, Uttar Pradesh, India - "Where Agra Meets Digital Luxury").

Shivay Private Limited specializes in 8 core service domains:
1. Website Development (Next.js, High-Speed Luxury UI, Web Applications, Ecommerce)
2. Graphic Design & Brand Creatives (Vector Logo Suites, Social Posts, Corporate Collateral)
3. Social Media Marketing & Growth (Instagram Reels, Viral Campaigns, Meta Ads)
4. 4K Video Production & 3D Motion Graphics (Cinema-grade reels, Product 3D visualizers, Animated openers)
5. Real Estate Marketing (Architectural 3D tours, Drone-style digital renders, High-ticket investor acquisition)
6. Complete Brand Identity & Design Guidelines (Luxury typography, Color systems, Master assets)
7. Personal Brand Architecture (Executive portals, Thought-leader presence)
8. High-ROI Digital Advertising (Google Search & Display, Meta targeted ads, Funnel design)

Agency Coordinates:
- Head Office: 25/56 Basai Khurd, Tajganj, Fatehabad Road, Agra, UP - 282001
- Phone / Direct WhatsApp: +91 9286187959
- Email: sshivay796@gmail.com
- First-Project Special Offer: FREE Logo + Video Reel + 3D Animation for new clients!

Tone: Highly professional, futuristic luxury, encouraging, sharp, and results-focused.
Provide concise, actionable, and inspiring creative advice or project outlines. Always highlight how Shivay Private Limited can execute this vision and remind them they can finalize their quote or claim the first-project special directly on WhatsApp (+91 9286187959). Format responses cleanly with brief bullet points.`;

      let prompt = message || `Please generate a tailored digital growth strategy and creative blueprint for ${brandName || 'our business'} in the ${industry || 'general'} industry, focusing on ${serviceInterest || 'full digital transformation'}.`;

      if (brandName) {
        prompt = `[Client: ${brandName}, Industry: ${industry || 'Not specified'}, Target Service: ${serviceInterest || 'General'}]\n\nUser Query: ${prompt}`;
      }

      const contents: Array<{ role?: string; parts: Array<{ text: string }> }> = [];

      if (Array.isArray(conversationHistory) && conversationHistory.length > 0) {
        for (const item of conversationHistory) {
          if (item.text) {
            contents.push({
              role: item.role === 'user' ? 'user' : 'model',
              parts: [{ text: item.text }],
            });
          }
        }
      }

      contents.push({
        role: 'user',
        parts: [{ text: prompt }],
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || 'Thank you for reaching out to Shivay Private Limited. We are ready to craft something iconic for your brand.';

      return res.json({
        success: true,
        reply: replyText,
      });
    } catch (error: any) {
      console.error('Gemini API consultation error:', error);
      const isMissingKey = error?.message?.includes('GEMINI_API_KEY');
      return res.status(500).json({
        error: isMissingKey
          ? 'Gemini API key is not configured in environment secrets.'
          : (error?.message || 'Failed to generate AI consultation response.'),
      });
    }
  });

  // AI Scope & Creative Brief Generator
  app.post('/api/ai/generate-brief', async (req, res) => {
    try {
      const { brandName, serviceName, goal, targetAudience, budgetBracket } = req.body;

      const ai = getAiClient();

      const systemInstruction = `You are Shivay Private Limited's AI Proposal Architect. 
Given a brief from a prospective client, generate a structured, luxury 3-phase execution roadmap with suggested deliverables, technical stack/creative direction, and estimated milestone timeline. Emphasize Shivay Private Limited's craftsmanship (Agra Tajganj headquarters, +91 9286187959). Return clean markdown.`;

      const prompt = `Generate a structured project roadmap for:
- Brand Name: ${brandName || 'Brand'}
- Selected Service: ${serviceName || 'Complete Digital Upgrade'}
- Primary Business Goal: ${goal || 'Brand Authority and Customer Acquisition'}
- Target Audience: ${targetAudience || 'General Premium Market'}
- Target Timeline/Bracket: ${budgetBracket || 'Custom Scale'}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.6,
        },
      });

      return res.json({
        success: true,
        brief: response.text,
      });
    } catch (error: any) {
      console.error('Gemini brief generator error:', error);
      return res.status(500).json({
        error: error?.message || 'Failed to generate project brief',
      });
    }
  });

  // AI Future Studio multi-mode generator
  app.post('/api/ai/studio-generate', async (req, res) => {
    try {
      const { mode, brandName, targetService, industry, extraDetails } = req.body;
      const ai = getAiClient();

      let systemPrompt = '';
      let userPrompt = '';

      if (mode === 'reel-script') {
        systemPrompt = `You are Shivay Private Limited's Senior Video Director and Viral Reel Architect in Agra. Generate a high-retention, commercial 4K Reel/Ad Script with:
1. 🪝 3-Second Visual & Audio Hook
2. 🎬 Scene-by-Scene Timeline (Visual cues + Voiceover dialogue)
3. ⚡ Music Beat & Sound FX Suggestions
4. 🚀 Call-to-Action for Shivay Private Limited (+91 9286187959). Keep it sharp and punchy.`;
        userPrompt = `Create a viral video script for: ${brandName || 'Brand'} in ${industry || 'Business'} showcasing ${targetService || 'Services'}. Extra details: ${extraDetails || 'Modern luxury visual tone'}`;
      } else if (mode === 'real-estate') {
        systemPrompt = `You are Shivay Private Limited's High-Ticket Real Estate Marketing Director in Agra (Tajganj, Fatehabad Road, NH-19).
Generate a high-converting property presentation strategy including:
1. 🏛️ Luxury Project Positioning & Angle
2. 📱 3D Architectural Walkthrough Visualizer Checklist
3. 🎯 High-Net-Worth Investor Targeting Strategy (Agra, Delhi-NCR, NRI)
4. 📞 Direct Booking Link to Shivay Private Limited (+91 9286187959)`;
        userPrompt = `Generate a luxury real estate launch plan for project: ${brandName || 'Premier Heights Agra'}. Target audience: ${extraDetails || 'Luxury homebuyers and high-yield investors'}`;
      } else if (mode === 'branding') {
        systemPrompt = `You are Shivay Private Limited's Principal Brand Identity Designer.
Generate an iconic corporate brand identity matrix with:
1. 🎨 Color Psychology & Hex Palette recommendations
2. 🔤 Luxury Typographic Pairing & Hierarchy
3. 💎 3 Slogan / Tagline Concepts
4. 📦 Essential Deliverables package from Shivay Private Limited (+91 9286187959)`;
        userPrompt = `Design a brand identity concept for: ${brandName || 'Elite Ventures'} in ${industry || 'Technology & Luxury Services'}. Style: ${extraDetails || 'Minimalist, authoritative, future-proof'}`;
      } else {
        // Default Strategy Blueprint
        systemPrompt = `You are Shivay AI, Senior Technology & Growth Architect at Shivay Private Limited (Agra, UP).
Generate a comprehensive 3-Phase Digital Transformation Architecture with:
1. 🚀 Phase 1: High-Speed Digital Portal & Modern UI
2. 📈 Phase 2: Creative Social Amplification & Lead Funnels
3. 💎 Phase 3: Brand Authority & Conversion Scaling
4. 📞 Actionable WhatsApp handover (+91 9286187959)`;
        userPrompt = `Generate a digital blueprint for ${brandName || 'Our Business'} in ${industry || 'General Industry'}. Primary Service Focus: ${targetService || 'Full 360 Transformation'}. Specific Goals: ${extraDetails || 'Market leadership and customer acquisition'}`;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: userPrompt,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        },
      });

      return res.json({
        success: true,
        result: response.text,
      });
    } catch (error: any) {
      console.error('AI Studio generator error:', error);
      return res.status(500).json({
        error: error?.message || 'Failed to generate AI content',
      });
    }
  });

  // Services metadata API endpoints
  app.get('/api/services', (_req, res) => {
    res.json({ success: true, services: SERVICES_DATA });
  });

  app.get('/api/services/:id', (req, res) => {
    const query = req.params.id.toLowerCase();
    const service = SERVICES_DATA.find(
      (s) =>
        s.id.toLowerCase() === query ||
        (s.slug && s.slug.toLowerCase() === query)
    );
    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }
    return res.json({ success: true, service });
  });

  // Vite integration & Dynamic Open Graph HTML Serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    // Handle HTML requests with dynamic OG tags injection in dev
    app.use(async (req, res, next) => {
      const url = req.originalUrl;
      const isHtmlRequest =
        req.method === 'GET' &&
        !url.startsWith('/api') &&
        !url.includes('.') &&
        (req.headers.accept?.includes('text/html') || !req.headers.accept);

      if (isHtmlRequest) {
        try {
          const rawHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
          const transformedHtml = await vite.transformIndexHtml(url, rawHtml);

          // Extract service query from ?service=... or /services/:id or /service/:id
          const serviceQuery =
            (req.query.service as string) ||
            url.split('/services/')[1]?.split('?')[0] ||
            url.split('/service/')[1]?.split('?')[0];

          const originUrl = `${req.protocol}://${req.get('host')}${url}`;
          const finalHtml = injectServiceMetaTags(transformedHtml, serviceQuery, originUrl);

          return res.status(200).set({ 'Content-Type': 'text/html' }).end(finalHtml);
        } catch (e) {
          vite.ssrFixStacktrace(e as Error);
          return next(e);
        }
      }
      return next();
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath, { index: false }));

    app.get('*', (req, res) => {
      const indexPath = path.join(distPath, 'index.html');
      if (fs.existsSync(indexPath)) {
        const rawHtml = fs.readFileSync(indexPath, 'utf-8');
        const serviceQuery =
          (req.query.service as string) ||
          req.originalUrl.split('/services/')[1]?.split('?')[0] ||
          req.originalUrl.split('/service/')[1]?.split('?')[0];

        const originUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
        const finalHtml = injectServiceMetaTags(rawHtml, serviceQuery, originUrl);

        res.status(200).set({ 'Content-Type': 'text/html' }).send(finalHtml);
      } else {
        res.sendFile(indexPath);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[SHIVAY SERVER] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
