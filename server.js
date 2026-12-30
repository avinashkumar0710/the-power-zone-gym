const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: 0,
  etag: true
}));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', gym: 'The Power Zone Gym' });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`The Power Zone Gym server running at http://localhost:${PORT}`);
});
