import mongoose from "mongoose";
import { saveMessage } from "../services/message.service.js";

async function messageHandler(io, socket) {
  //receives message, validate, and savemessage to db 
  socket.on("message", async ({ conversationId, text } = {}, ack) => {
    try {
      if (!mongoose.isValidObjectId(conversationId) || !text?.trim()) {
        return ack?.({ ok: false, error: "Invalid data" });
      }
      const payload = {
        conversationId,
        senderId: socket.data?.userId,
        text: text.trim(),
      };
      const message = await saveMessage(payload);
      if (!message) {
        return ack?.({ ok: false, error: "Something went wrong" });
      }
      ack?.({ ok: true, message: "Message created successfully" , message});
      io.emit("msg", message);
      return ;
    } catch (error) {
      console.error(error);
    }
  });

}

export default messageHandler;
