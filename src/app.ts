import cookieParser from "cookie-parser";
import cors from "cors";
import express, {
	type Application,
	type NextFunction,
	type Request,
	type Response,
} from "express";
import helmet from "helmet";
import httpStatus from "http-status";
import morgan from "morgan";
import passport from "passport";
import config from "./config/index.js";
import "./config/passport.js";
import { globalErrorHandler } from "./middlewares/globalErrorHandler.js";
import { notFound } from "./middlewares/notFound.js";
import { globalRateLimiter } from "./middlewares/rate-limiter.js";
import { AuthRoutes } from "./module/auth/auth.route.js";
import { HealthRoute } from "./module/health/health.route.js";
import { MessageRoutes } from "./module/message/message.route.js";
import { SkillRoutes } from "./module/skill/skill.route.js";

const app: Application = express();

// Security headers
app.use(helmet());

// Logging
app.use(morgan("dev"));

// CORS configuration
app.use(
	cors({
		origin: config.frontend_url,
		credentials: true,
	}),
);

// Parse request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Parse cookies
app.use(cookieParser());
app.use(passport.initialize());

// Global rate limiter
app.use(globalRateLimiter);

//******** Main Routes *********//
app.use("/api/v1/auth", AuthRoutes);
app.use("/api/v1/skills", SkillRoutes);
app.use("/api/v1/messages", MessageRoutes);

// Health route - checks real dependency connectivity
app.use("/health", HealthRoute);

// For testing
app.delete("/test", async (req: Request, res: Response, next: NextFunction) => {
	try {
		const payload = req.body;
		console.log(payload);

		res.status(200).json({
			success: true,
			message: "Welcome to rafi-ahmmed portfolio api",
			data: "",
		});
	} catch (error) {
		console.log(error);
		next(error);
	}
});

// Root route
app.get("/", async (_req: Request, res: Response) => {
	res.status(httpStatus.OK).json({
		success: true,
		message: "Welcome to rafi-ahmmed portfolio api",
	});
});

app.use(globalErrorHandler);
app.use(notFound);

export default app;
