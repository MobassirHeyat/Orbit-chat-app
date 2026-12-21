import { Router } from "express";
import { loginController, registerController, refreshController, getMeController, logoutController } from "../controllers/auth.controllers.js";

const authRouter = Router();

//post routes
authRouter.post("/register", registerController);
authRouter.post("/login", loginController);
authRouter.post("/logout", logoutController);
authRouter.post("/refresh-token", refreshController);

//get routes
authRouter.get("/get-me", getMeController);

export default authRouter;