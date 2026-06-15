const http = require('http');

const server = http.createServer((req, resp) => {
    resp.writeHead(200, { "Content-Type": "text/plain" });
    resp.end("Server Running!");
});

// server.listen(3000);

server.listen(3000, () => {
    console.log("Server chal raha hai: http://localhost:3000");
});