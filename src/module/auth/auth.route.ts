import { Router } from "express";
import { AuthControllers } from "./auth.controller.js";

const router = Router();

router.post(
	"/google-login", AuthControllers.googleLogin
);

export const AuthRoutes = router;
