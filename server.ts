import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { handleFormSubmission } from './src/server/formHandler.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  // Server-side form validation & delivery endpoint
  app.post('/api/submit', async (req, res) => {
    try {
      const clientIp = req.ip || req.socket.remoteAddress || '';
      const result = await handleFormSubmission(req.body, clientIp);
      res.status(result.status).json(result.body);
    } catch {
      res.status(500).json({
        ok: false,
        message: 'Unexpected server error. Please call or WhatsApp 064 011 2941.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath, { maxAge: '1h' }));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output missing. Run npm run build.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Black Youth Empowerment server listening on http://localhost:${PORT}`);
  });
}

startServer();
