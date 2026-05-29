const http = require('http');

const server = http.createServer((req, res) => {
    res.end('Hello! My Node server is running.');
});

server.listen(8080, () => {
    console.log('Server chal raha hai: http://localhost:8080');
});