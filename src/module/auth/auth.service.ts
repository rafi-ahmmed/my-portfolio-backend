import bcrypt from "bcryptjs";
import httpStatus from "http-status";
import type { JwtPayload, SignOptions } from "jsonwebtoken";
import config from "../../config/index.js";
import AppError from "../../errors/appError.js";
import { prisma } from "../../lib/prisma.js";
import { generateToken, verifyToken } from "../../utils/jwt.js";
import type { loginPayload } from "./auth.validation.js";

const createTokens = async (payload: {
	id: string;
	name: string;
	email: string;
	role: string;
}) => {
	const accessToken = await generateToken(
		payload,
		config.jwt_access_secret,
		config.jwt_access_expires_in as SignOptions["expiresIn"],
	);

	const refreshToken = await generateToken(
		payload,
		config.jwt_refresh_secret,
		config.jwt_refresh_expires_in as SignOptions["expiresIn"],
	);

	return { accessToken, refreshToken };
};

const login = async (payload: loginPayload) => {
	const { email, password } = payload;

	const admin = await prisma.admin.findUnique({
		where: {
			email,
		},
	});

	if (!admin) {
		throw new AppError(httpStatus.NOT_FOUND, "Admin not found");
	}

	if (!admin.password) {
		throw new AppError(
			httpStatus.BAD_REQUEST,
			"Password login is not available for this account continue with google",
		);
	}

	const isVerified = await bcrypt.compare(password, admin.password);

	if (!isVerified) {
		throw new AppError(httpStatus.BAD_REQUEST, "Password Incorrect");
	}

	const tokenPayload = {
		id: admin.id,
		name: admin.name,
		email: admin.email,
		role: admin.role,
	};

	return createTokens(tokenPayload);
};

const refreshToken = async (token: string) => {
	if (!token) {
		throw new AppError(httpStatus.UNAUTHORIZED, "Refresh token is required");
	}

	const verified = verifyToken(token, config.jwt_refresh_secret);
	if (!verified.success) {
		throw new AppError(
			httpStatus.UNAUTHORIZED,
			"Invalid or expired refresh token",
		);
	}

	const decoded = verified.data as JwtPayload;
	const admin = await prisma.admin.findUnique({
		where: { id: decoded.id as string },
	});

	if (!admin) {
		throw new AppError(httpStatus.UNAUTHORIZED, "User not found");
	}

	const tokenPayload = {
		id: admin.id,
		name: admin.name,
		email: admin.email,
		role: admin.role,
	};

	return createTokens(tokenPayload);
};

export const AuthServices = {
	login,
	refreshToken,
};
