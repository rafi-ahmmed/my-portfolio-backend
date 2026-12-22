import type { Request, Response } from "express";
import httpStatus from "http-status";
import type { SignOptions } from "jsonwebtoken";
import type { Admin } from "../../../prisma/generated/prisma/client.js";
import config from "../../config/index.js";
import AppError from "../../errors/appError.js";
import { setAuthCookie } from "../../utils/authCookie.js";
import catchAsync from "../../utils/catchAsync.js";
import { generateToken } from "../../utils/jwt.js";

const googleCallback = catchAsync(async (req: Request, res: Response) => {
	const user = req.user as Admin | undefined;

	console.log("user data callback==", user);

	if (!user) {
		throw new AppError(httpStatus.UNAUTHORIZED, "Google authentication failed");
	}

	const tokenPayload = {
		id: user.id,
		email: user.email,
		role: user.role,
		authProvider: user.authProvider,
	};

	const accessToken = await generateToken(
		tokenPayload,
		config.jwt_access_secret,
		config.jwt_access_expires_in as SignOptions["expiresIn"],
	);

	const refreshToken = await generateToken(
		tokenPayload,
		config.jwt_refresh_secret,
		config.jwt_refresh_expires_in as SignOptions["expiresIn"],
	);

	setAuthCookie(res, { accessToken, refreshToken });

	const redirectBase = config.frontend_url || "/";
	return res.redirect(`${redirectBase}/admin/dashboard?login=success`);
});

export const AuthControllers = {
	googleCallback,
};
