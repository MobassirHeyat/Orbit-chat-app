// import { verifyAccessToken } from "../../utils/tokens.js";

export function socketAuth(socket, next) {
  const token = socket.handshake.auth?.token || 
  socket.handshake.headers.authorization?.split(" ")[1];

  if (!token || typeof token !== "string") {
    return next(new Error("UNAUTHORIZED"));
  }
  
  try {
    const payload = verifyAccessToken(token);
    socket.data.userId = payload.sub;
    next();
  } catch {
    next(new Error("UNAUTHORIZED"));
  }
}