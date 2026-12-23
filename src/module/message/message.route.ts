import { Router } from "express";
import { contactMessageLimiter } from "../../middlewares/rate-limiter.js";
import { validateRequest } from "../../middlewares/validateRequest.js";
import { MessageControllers } from "./message.controller.js";
import { MessageValidation } from "./message.validation.js";

const router = Router();

router.post(
	"/send-message",
	contactMessageLimiter,
	validateRequest(MessageValidation.sendMessageZodSchema),
	MessageControllers.sendMessage,
);

export const MessageRoutes = router;
