import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest.js";
import { MessageControllers } from "./message.controller.js";
import { MessageValidation } from "./message.validation.js";

const router = Router();

router.post(
	"/send-message",
	validateRequest(MessageValidation.sendMessageZodSchema),
	MessageControllers.sendMessage,
);

export const MessageRoutes = router;
