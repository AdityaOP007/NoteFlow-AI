import app from './app';
import { config } from './config/db';

const PORT = config.port;

const server = app.listen(PORT, () => {
  console.log(`
  🚀 Server is running!
  🔉 Listening on port: ${PORT}
  🌍 Environment: ${config.nodeEnv}
  `);
});

// Handle unhandled rejections
process.on('unhandledRejection', (err: any) => {
  console.log('UNHANDLED REJECTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

process.on('SIGTERM', () => {
  console.log('👋 SIGTERM RECEIVED. Shutting down gracefully');
  server.close(() => {
    console.log('💥 Process terminated!');
  });
});
