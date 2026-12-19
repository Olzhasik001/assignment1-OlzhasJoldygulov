const http = require('node:http');
const { route } = require('./router');
const { HttpError, sendError } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const startedAt = Date.now();

  res.on('finish', () => {
    const path = req.url.split('?')[0];
    const duration = Date.now() - startedAt;
    console.log(`[${new Date().toISOString()}] ${req.method} ${path} ${res.statusCode} - ${duration}ms`);
  });

  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    await route(req, res, url);
  } catch (err) {
    if (res.headersSent) return res.end();
    if (err instanceof HttpError) {
      return sendError(res, err.status, err.message, err.details);
    }
    console.error(err);
    sendError(res, 500, 'Internal server error');
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});