import { Router } from 'express';
import { databaseState } from '../config/db';

const router = Router();

router.get('/', (_req, res) => {
  const db = databaseState();
  res.status(db === 'connected' ? 200 : 503).json({
    status: db === 'connected' ? 'ok' : 'degraded',
    service: 'tidy-api',
    database: db,
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

export default router;
