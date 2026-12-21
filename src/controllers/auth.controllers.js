import ApiError from "../utils/ApiError.js";
import { validateUserField } from "../utils/validation.js";
import bcrypt from "bcrypt";
import user_Model from "../models/user.model.js";
import jsonwebtoken from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";
import { generateAccessToken, generateRefreshToken } from "../utils/generateToken.js";
import ROUTES_PREFIX from "../routes/ROUTES_PREFIX.js";

const SALT_ROUNDS = 10;

export async function registerController(req, res) {
    const { username, password } = req.body ?? {};
    try {
        const validUserField = await validateUserField(username, password);
        if (!validUserField.isvalid) {
            throw new ApiError(400, validUserField.message)
        }
        const isUserExists = await user_Model.findOne({ username: validUserField.cleanName });
        if (isUserExists) {
            throw new ApiError(409, "User already exists")
        }

        const hash_password = await bcrypt.hash(password, SALT_ROUNDS);
        const newUser = await user_Model.create({
            username: validUserField.cleanName,
            password: hash_password
        });

        const payload = { id: newUser._id, username: newUser.username };
        const accessToken = generateAccessToken(payload);
        const refreskToken = generateRefreshToken(payload);

        res.cookie("refreshToken", refreskToken, {
            httOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: `${ROUTES_PREFIX}/refresh-token`

        });

        return res.status(201).json({
            message: "User registered successfully",
            data: payload,
            accessToken
        })
    } catch (error) {
        if (error.statusCode === 400 || error.statusCode === 409) {
            return res.status(error.statusCode).json({
                error: error.message
            })
        }
        else return res.status(500).json({ error: "Internal server error" })
    }
}

export async function loginController(req, res) {
    const { username, password } = req.body ?? {};
    try {
        const validUserField = await validateUserField(username, password);
        if (!validUserField.isvalid) {
            throw new ApiError(400, validUserField.message)
        }
        const user = await user_Model.findOne({ username: validUserField.cleanName }).select("+password");

        const isPassword = await bcrypt.compare(password, user.password);
        if (!isPassword) {
            return res.status(400).json({
                error: "Invalid username or password"
            })
        }

        const payload = { id: user._id, username: user.username };
        const accessToken = generateAccessToken(payload);
        const refreskToken = generateRefreshToken(payload);

        res.cookie("refreshToken", refreskToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: `${ROUTES_PREFIX}/refresh-token`
        });

        return res.status(200).json({
            message: "Logged in successfully",
            data: payload,
            accessToken
        })
    } catch (error) {
        if (error.statusCode === 400) {
            return res.status(error.statusCode).json({
                error: error.message
            })
        }
        else return res.status(500).json({ error: "Internal server error" })
    }
}

export async function logoutController(req, res) {
    return res.status(200).clearCookie("refreshToken", {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        path: `${ROUTES_PREFIX}/refresh-token`
    }).json({ message: "Logged out successfully" })
}

export async function refreshController(req, res) {
    const token = req.cookies?.refreshToken;
    try {
        const decoded = jsonwebtoken.verify(token, JWT_SECRET);

        const user = await user_Model.findById({ _id: decoded.id });

        const payload = { id: user._id, username: user.username };
        const accessToken = generateAccessToken(payload);
        const refreskToken = generateRefreshToken(payload);
    
        res.cookie("refreshToken", refreskToken, {
            httpOnly: true,
            secure : false,
            sameSite : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: `${ROUTES_PREFIX}/refresh-token`
        });

        return res.status(200).json({
            message: "Access token Created successfully",
            accessToken
        })
    } catch (error) {
        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({
                error: "Invalid or expired refresh token"
            })
        }
        else return res.status(500).json({ error: "Internal server error" })
    }
}

export async function getMeController(req, res) {
    const token = req.headers.authorization?.split(" ")[1];
    try {
        const decoded = jsonwebtoken.verify(token, JWT_SECRET);
        const user = await user_Model.findById({ _id: decoded.id });
        const payload = { id: user._id, username: user.username };

        return res.status(200).json({
            message: "User fetched successfully",
            data : payload
        })
    } catch (error) {
        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({
                error: "Invalid or expired refresh token"
            })
        }
        else return res.status(500).json({ error: "Internal server error" })
    }
}