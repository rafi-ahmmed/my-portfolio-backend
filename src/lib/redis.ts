import { createClient } from "redis";
import config from "../config/index.js";

export type RedisStatus = "disabled" | "connecting" | "connected" | "error";

const hasRedisConfig = Boolean(config.redis_host && config.redis_port);

export const redisClient = hasRedisConfig
	? createClient({
			username: config.redis_username || undefined,
			password: config.redis_password || undefined,
			socket: {
				host: config.redis_host,
				port: Number(config.redis_port),
			},
		})
	: null;

let redisStatus: RedisStatus = hasRedisConfig ? "connecting" : "disabled";
let redisError: string | null = null;

if (redisClient) {
	redisClient.on("connect", () => {
		redisStatus = "connecting";
	});
	redisClient.on("ready", () => {
		redisStatus = "connected";
		redisError = null;
	});
	redisClient.on("end", () => {
		if (redisStatus !== "error") redisStatus = "disabled";
	});
	redisClient.on("error", (err: Error) => {
		redisStatus = "error";
		redisError = err.message;
	});
}

export const getRedisStatus = () => ({
	enabled: hasRedisConfig,
	status: redisStatus,
	error: redisError,
});

export const connectRedis = async (): Promise<void> => {
	if (!redisClient) {
		redisStatus = "disabled";
		return;
	}
	try {
		if (!redisClient.isOpen) {
			redisStatus = "connecting";
			await redisClient.connect();
		}
		redisStatus = "connected";
		redisError = null;
	} catch (err) {
		redisStatus = "error";
		redisError = err instanceof Error ? err.message : "Unknown redis error";
	}
};
