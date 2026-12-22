import {
	type NextFunction,
	type Request,
	type Response,
	Router,
} from "express";
import passport from "passport";
import type { Admin } from "../../../prisma/generated/prisma/client.js";
import AppError from "../../errors/appError.js";
import { AuthControllers } from "./auth.controller.js";

const router = Router();

router.get(
	"/google",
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

export const AuthRoutes = router;
