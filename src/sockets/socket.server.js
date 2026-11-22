import { Server } from "socket.io";
import { socketAuth } from "../middlewares/socket.auth.js";

export default function initializeSocket(httpServer) {
    const io = new Server(httpServer);

    // io.use(socketAuth);

    io.on("connection", (socket) => {
        console.log(`a user is connected ${socket.id}`);
        io.emit("msg", { senderName: "kakku", msg: "hey buddy" })

        socket.on("msg", (msg) => {
            console.log(msg);
            console.log(`msg event received`);
            io.emit("msg", { senderName: "kakku", msg: "hey buddy" })
        })
        
        socket.on("disconnect", () => {
            console.log(`a user is disconnected ${socket.id}`);
        })
    })
}
