// Create a simple Node.js server using the http module that responds with
//  “Hello Node.js” when opened in the browser on port 3000

const http = require("http");

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end("Hello Node.js\n");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
