const http = require('node:http');

const page = (version) => `<h1>Hello from ECS</h1><p>Version: ${version}</p>`;

const server = () => http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(page(process.env.APP_VERSION || 'local'));
});

module.exports = { page, server };
