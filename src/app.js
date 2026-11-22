import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.routes.js";
import ROUTES_PREFIX from "./routes/ROUTES_PREFIX.js";
import cookieParser from "cookie-parser";

export const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(cors({
    origin: "*",
    Credential: true
}));


app.use(ROUTES_PREFIX, authRouter);

//protected routes

