import { Router } from "express";

const router = Router();

// router.post(
// 	"/login",
// 	loginAndRegisterRateLimiter,
// 	validateRequest(authValidation.loginZodSchema),
// 	authControllers.login,
// );

export const authRoutes = router;
