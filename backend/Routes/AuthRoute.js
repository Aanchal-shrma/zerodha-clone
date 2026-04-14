import { Signup } from "../Controllers/AuthController.js";
import { Login } from "../Controllers/AuthController.js";
import userVerification from "../Middlewares/AuthMiddlewares.js";
import express from "express";

const router = express.Router();

router.post('/',userVerification)
router.post("/signup", Signup);
router.post('/login', Login)

export default router;