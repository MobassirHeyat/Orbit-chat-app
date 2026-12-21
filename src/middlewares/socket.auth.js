import jsonwebtoken from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";

export function socketAuth(socket, next) {
  const token = socket.handshake.auth?.token;
  socket.handshake.headers.authorization?.split(" ")[1];
  if (!token || typeof token !== "string") {
    return next(new Error("UNAUTHORIZED"));
  }
  try {
    const payload = jsonwebtoken.verify(token, JWT_SECRET);
    socket.data.userId = payload.id;
    next();
  } catch {
    next(new Error("UNAUTHORIZED"));
  }
}
