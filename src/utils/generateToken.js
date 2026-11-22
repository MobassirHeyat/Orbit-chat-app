import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";

export function generateAccessToken(payload){
    const accessToken = jwt.sign(payload, JWT_SECRET, {expiresIn : "30m"});
    return accessToken;
}

export function generateRefreshToken(payload){
    const refreshToken = jwt.sign(payload, JWT_SECRET, {expiresIn : "7d"});
    return refreshToken;
}
