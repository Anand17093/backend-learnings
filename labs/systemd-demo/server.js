const http = require("node:http");

const server = http.createServer((req, res) => {
    if (req.url === "/crash") {
        console.log("Simulating application crash...");

        setTimeout(() => {
            throw new Error("Intentional crash for systemd testing");
        }, 100);

        res.end("Crash scheduled");
        return;
    }

    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Backend is running!");
});

server.listen(3000, "0.0.0.0", () => {
    console.log("Backend listening on port 3000");
});
