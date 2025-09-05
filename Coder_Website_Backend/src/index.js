import connectDB from './db/Server.js';
import { app } from './app.js';
import dotenv from "dotenv";
import http from "http";
import { initSocket } from "./Socket/socket.js";

dotenv.config({ path: "./.env" });

const server = http.createServer(app);

connectDB().then(() => {
  initSocket(server);

  server.listen(process.env.PORT || 8000, () => {
    console.log(`Server running on port ${process.env.PORT || 8000}`);
  });
}).catch((error) => {
  console.error("MongoDB failed to connect:", error);
});
