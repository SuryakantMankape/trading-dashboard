const express = require("express");
const http = require("http");
const cors = require("cors");
const setupWebSocket = require("./websocket");

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  res.send("Backend running");
});

const server = http.createServer(app);

// attach websocket
setupWebSocket(server);

const PORT = 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});