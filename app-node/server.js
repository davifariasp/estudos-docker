const http = require('http');

const HOST = '0.0.0.0';
const PORT = process.env.PORTA || 3000;

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    return sendJson(res, 200, {
      message: 'Olá! Servidor Node.js rodando 🚀',
    });
  }

  if (req.method === 'GET' && req.url === '/health') {
    return sendJson(res, 200, {
      status: 'ok',
      uptime: process.uptime(),
    });
  }

  return sendJson(res, 404, { error: 'Rota não encontrada' });
});

server.listen(PORT, HOST, () => {
  console.log(`Servidor rodando em http://${HOST}:${PORT}`);
});
