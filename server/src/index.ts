import { createApp } from './app';
import { connectDatabase, disconnectDatabase } from './config/db';
import { env } from './config/env';
import { createServer } from 'http';
import { initializeSocket, setIO } from './lib/socket';

async function main() {
  await connectDatabase();
  const app = createApp();
  const httpServer = createServer(app);

  // Initialize Socket.IO
  const io = initializeSocket(httpServer);
  setIO(io);

  const server = httpServer.listen(env.port, () => {
    console.log(`[api] Tidy API listening on http://localhost:${env.port}`);
    console.log(`[api] health check: http://localhost:${env.port}/api/health`);
    console.log(`[api] Socket.IO enabled`);
  });

  const shutdown = async (signal: string) => {
    console.log(`[api] ${signal} received, shutting down`);
    io.close();
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 8000).unref();
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}

main().catch((error) => {
  console.error('[api] failed to start', error);
  process.exit(1);
});
