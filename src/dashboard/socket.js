import { WebSocketServer } from "ws";

export const wss = new WebSocketServer({ port: 8080 });

export function broadcast(data) {
  const msg = JSON.stringify(data);
  wss.clients.forEach(c => c.readyState === 1 && c.send(msg));
}

console.log("📊 Dashboard WS → ws://localhost:8080");
