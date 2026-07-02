require('dotenv').config();
const app = require('./src/app');
const config = require('./src/config');

const PORT = config.port;

const server = app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════════════════╗
  ║                                                           ║
  ║   Task Management API                                     ║
  ║   Environment: ${config.env.padEnd(42)}║
  ║   Port: ${PORT.toString().padEnd(49)}║
  ║   Server running at: http://localhost:${PORT}               ║
  ║                                                           ║
  ╚═══════════════════════════════════════════════════════════╝
  `);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});

process.on('SIGINT', () => {
  console.log('\nSIGINT signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

module.exports = server;
