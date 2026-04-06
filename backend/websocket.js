const WebSocket = require("ws");
const { generatePrice } = require("./priceEngine");

function setupWebSocket(server) {
  const wss = new WebSocket.Server({ server });

  wss.on("connection", (ws) => {
    console.log("Client connected");

    ws.on("close", () => {
      console.log("Client disconnected");
    });
  });

  // Send price every second
  setInterval(() => {
    const newPrice = generatePrice();

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({ price: newPrice }));
      }
    });
  }, 1000);
}

module.exports = setupWebSocket;