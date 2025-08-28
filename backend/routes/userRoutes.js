import express from "express";
import { login, register,getAllUsers, logout} from "../controllers/userController.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();


router.post("/register", register);
router.post("/login", login);
router.get("/users", verifyToken, getAllUsers);
router.post("/logout",  logout);



export default router;
