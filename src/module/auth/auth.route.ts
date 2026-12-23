import {
	type NextFunction,
	type Request,
	type Response,
	Router,
} from "express";
import passport from "passport";
import type { Admin } from "../../../prisma/generated/prisma/client.js";
import AppError from "../../errors/appError.js";
import {
	googleLoginRateLimiter,
	loginAndRegisterRateLimiter,
} from "../../middlewares/rate-limiter.js";
import { validateRequest } from "../../middlewares/validateRequest.js";
import { AuthControllers } from "./auth.controller.js";
import { AuthValidation } from "./auth.validation.js";

const router = Router();

router.get(
	"/google",
	googleLoginRateLimiter,
	passport.authenticate("google", {
		scope: ["profile", "email"],
		session: false,
		prompt: "select_account",
	}),
);

router.get(
	"/callback/google",
	(req: Request, res: Response, next: NextFunction) => {
		passport.authenticate(
			"google",
			{ session: false },
			(
				err: Error | null,
				user: Admin | false | undefined,
				info?: { message?: string },
			) => {
				if (err) return next(err);
				if (!user)
					return next(
						new AppError(401, info?.message || "Google authentication failed"),
					);
				req.user = user as Express.User;
				return AuthControllers.googleCallback(req, res, next);
			},
		)(req, res, next);
	},
);

router.post(
	"/login",
	loginAndRegisterRateLimiter,
	validateRequest(AuthValidation.loginZodSchema),
	AuthControllers.login,
);

router.post("/refresh-token", AuthControllers.refreshToken);

export const AuthRoutes = router;
