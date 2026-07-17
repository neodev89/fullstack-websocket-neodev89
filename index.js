import http from "http";
import WebSocket from "ws";

const server = http.createServer();
const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
    console.log("Client connesso!");

    ws.on("message", (message) => {
        console.log("Messaggio ricevuto: ", message.toString());

        //Echo + broadcast
        ws.send(`Echo: ${message}`);
        wss.clients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(`Broadcast: ${message}`);
            }
        });
    });

    ws.on("close", () => {
        console.log("Client disconnesso");
    });
});

server.listen(4000, () => {
    console.log(`Server connesso su ws://localhost:4000`);
});
