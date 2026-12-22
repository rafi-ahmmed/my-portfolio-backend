import type { Request, Response } from "express";
import httpStatus from "http-status";
import type { SignOptions } from "jsonwebtoken";
import type { Admin } from "../../../prisma/generated/prisma/client.js";
import config from "../../config/index.js";
import AppError from "../../errors/appError.js";
import { setAuthCookie } from "../../utils/authCookie.js";
import catchAsync from "../../utils/catchAsync.js";
import { generateToken } from "../../utils/jwt.js";
import sendResponse from "../../utils/sendResponse.js";
import { AuthServices } from "./auth.service.js";

const googleCallback = catchAsync(async (req: Request, res: Response) => {
	const user = req.user as Admin | undefined;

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

const login = catchAsync(async (req: Request, res: Response) => {
	const result = await AuthServices.login(req.body);

	setAuthCookie(res, result);

	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Logged in successfully",
		data: result,
	});
});

const refreshToken = catchAsync(async (req: Request, res: Response) => {
	const token =
		(req.cookies?.refreshToken as string | undefined) ||
		(req.body?.refreshToken as string | undefined) ||
		(req.headers["x-refresh-token"] as string | undefined);

	if (!token) {
		throw new AppError(httpStatus.UNAUTHORIZED, "Refresh token is required");
	}

	const tokens = await AuthServices.refreshToken(token);
	setAuthCookie(res, tokens);

	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Access token refreshed successfully",
		data: tokens,
	});
});

export const AuthControllers = {
	googleCallback,
	login,
	refreshToken,
};
