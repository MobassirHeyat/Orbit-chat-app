import jsonwebtoken from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";
import user_Model from "../models/user.model.js";

async function authMiddleware(req, res, next){
    const token = req.headers.authorization?.split(" ")[ 1 ];
    try {
        const decoded = jsonwebtoken.verify(token, JWT_SECRET);
        const user = await user_Model.findById({ _id: decoded.id });
        if(!user){
            return res.status(400).json({
                error : "Unauthorized"
            })
        }
        req.user = {
            id : user._id,
            username : user.username,
        }
        next();
    } catch (error) {
        return res.status(500).json({
            error : "Internal server error"
        })
    }
} 

export default authMiddleware;