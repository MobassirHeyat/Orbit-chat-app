import { connectDB } from "./src/config/db.js";
import { app } from "./src/app.js"
import http from "http";
import initializeSocket from "./src/sockets/socket.server.js"; 

export const httpServer = http.createServer(app);

await connectDB();

initializeSocket(httpServer);

httpServer.listen(3000, () => {
    console.log(`server is running on 3000`);
})