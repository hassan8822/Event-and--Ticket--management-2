import {Router} from "express";
import { authController } from "./auth.controler";

import validatedSignUp from "../../middleware/auth.validation";


const router = Router();

router.post("/signup",validatedSignUp(), authController.signUpControl);
router.post("/login", authController.loginControler);

export const authRouter = router;
