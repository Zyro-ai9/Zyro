import dotenv from 'dotenv';
import express from 'express';
import handler from './api/analyze.js';
import type { VercelRequest, VercelResponse } from '@vercel/node';

// Load environment variables from .env.local
dotenv.config({ path: '.env.local' });

const app = express();
app.use(express.json());

// CORS middleware
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// API route
app.post('/api/analyze', async (req, res) => {
  try {
    // Convert Express req/res to Vercel req/res format
    const vercelReq: VercelRequest = {
      method: req.method,
      url: req.url,
      headers: req.headers,
      body: req.body,
      query: req.query,
    } as any;

    const vercelRes = {
      statusCode: 200,
      setHeader: (key: string, value: string) => {
        res.setHeader(key, value);
        return vercelRes;
      },
      status: (code: number) => {
        res.status(code);
        return vercelRes;
      },
      json: (data: any) => {
        res.json(data);
        return vercelRes;
      },
      end: () => {
        return vercelRes;
      }
    } as any;

    await handler(vercelReq, vercelRes);
  } catch (error) {
    console.error('API error:', error);
    res.status(500).json({ error: 'Analysis failed' });
  }
});

const PORT = 3003;
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});

