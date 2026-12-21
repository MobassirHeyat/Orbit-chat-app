import { Router } from "express";
import { getAllUsers, getChats, getOrCreateConversation } from "../controllers/chat.controllers.js";

const chatRouter = Router();

chatRouter.get(`/get-all-users`, getAllUsers);
chatRouter.get(`/get-chats`, getChats);

chatRouter.post(`/get-conversation`, getOrCreateConversation);


export default chatRouter;