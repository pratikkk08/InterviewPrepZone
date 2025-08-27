import http from "node:http";

const port = process.env.PORT || 5000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({
    ok: true,
    service: "ipz-server",
    path: req.url,
    time: new Date().toISOString()
  }));
});

server.listen(port, () => {
  console.log("ipz-server running on http://localhost:" + port);
});
