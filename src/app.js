import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.routes.js";
import ROUTES_PREFIX from "./routes/ROUTES_PREFIX.js";
import cookieParser from "cookie-parser";
import { CLIENT_URL } from "./config/env.js";
import chat_router from "./routes/chat.routes.js";
import authMiddleware from "./middlewares/auth.middleware.js";

export const app = express();

//middlewares
app.use(cors({
    origin: CLIENT_URL,
    credentials : true
}));
app.use(cookieParser());
app.use(express.json());



app.use(ROUTES_PREFIX, authRouter);

app.use(authMiddleware);

//protected routes
app.use(ROUTES_PREFIX, chat_router)

