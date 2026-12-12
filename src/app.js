const http = require('node:http');
function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  if (req.method === 'GET' && req.url === '/api/health') {
    res.writeHead(200); res.end(JSON.stringify({status:'ok',service:'backend-starter'})); return;
  }
  res.writeHead(404);res.end(JSON.stringify({error:'Route not found'}));
}
module.exports = {handler, createServer: () => http.createServer(handler)};
