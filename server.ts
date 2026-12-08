import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { apiRouter } from './server/routes.ts';
import {
  applySecurityHeaders,
  blockExposedFiles,
  createRateLimiter,
  strictCors,
} from './server/security.ts';

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProduction = process.env.NODE_ENV === 'production';

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security middleware applied to every request
  app.use(blockExposedFiles);
  app.use(applySecurityHeaders);
  app.use(strictCors);

  // Strict JSON body size limit to block oversized payload attacks
  app.use(express.json({ limit: '32kb' }));

  const globalApiLimiter = createRateLimiter({
    name: 'api-limiter',
    windowMs: 60 * 1000,
    maxRequests: 120,
  });

  app.use('/api', globalApiLimiter, apiRouter);

  // Handle malformed JSON payloads safely without leaking stack traces
  app.use(
    (
      err: Error & { status?: number; type?: string },
      _req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (err?.type === 'entity.parse.failed' || err?.status === 400) {
        res.status(400).json({ error: 'Malformed JSON request body.' });
        return;
      }
      if (err?.type === 'entity.too.large' || err?.status === 413) {
        res.status(413).json({ error: 'Request payload exceeds size limit.' });
        return;
      }
      next(err);
    }
  );

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(
      express.static(distDir, {
        dotfiles: 'deny',
        index: 'index.html',
      })
    );
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'Endpoint not found.' });
        return;
      }
      const indexFile = path.resolve(distDir, 'index.html');
      if (!fs.existsSync(indexFile)) {
        next();
        return;
      }
      res.sendFile(indexFile);
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`CyberSafe server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start CyberSafe server:', err instanceof Error ? err.message : err);
  process.exit(1);
});
