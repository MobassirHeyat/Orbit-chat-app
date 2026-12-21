import { Server } from "socket.io";
import { socketAuth } from "../middlewares/socket.auth.js";
import cors from "cors";
import messageHandler from "./message.socket.js";

export default function initializeSocket(httpServer) {
    const io = new Server(httpServer, {
        cors: {
            origin: "http://localhost:5173",   // your React client's exact origin
            methods: ["GET", "POST"],
            credentials: true,
        },
    });

    io.use(socketAuth);

    io.on("connection", (socket) => {
        messageHandler(io, socket);

        socket.on("disconnect", () => {
            console.log(`a user is disconnected ${socket.id}`);
        })
    })
}
