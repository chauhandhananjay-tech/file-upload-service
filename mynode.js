const http = require('http');
const data = require('./data');

const server = http.createServer((req, res) => {
    // 200 ko number rakhein aur slash sahi karein
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.write(JSON.stringify(data));
    res.end();
});

server.listen(1537, () => {
    console.log("Server successfully start ho gaya hai port 1537 par");
});