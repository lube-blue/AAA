const http = require('http');
const os = require('os');

const hostname = os.hostname();
const port = 80;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end(`Hello from Node.js Pod! Host: ${hostname}\n`);
});

server.listen(port, () => {
  console.log(`Server running at http://0.0.0.0:${port}/`);
});

