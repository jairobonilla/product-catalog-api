import { createApp } from './app.js';

// Cloud Run injects PORT; default to 8080 locally.
const port = Number(process.env.PORT ?? 8080);

const server = createApp().listen(port, () => {
  console.log(JSON.stringify({ severity: 'INFO', message: `product-catalog-api listening on port ${port}` }));
});

// Cloud Run sends SIGTERM before stopping an instance.
process.on('SIGTERM', () => {
  server.close(() => process.exit(0));
});
