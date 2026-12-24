import type { Request, Response } from "express";
import httpStatus from "http-status";
import catchAsync from "../../utils/catchAsync.js";
import sendResponse from "../../utils/sendResponse.js";
import { MessageServices } from "./message.service.js";

const sendMessage = catchAsync(async (req: Request, res: Response) => {
	const result = await MessageServices.sendMessage(req.body);

	sendResponse(res, {
		statusCode: httpStatus.CREATED,
		success: true,
		message: "Thanks for reaching out! I'll respond soon..",
		data: result,
	});
});

export const MessageControllers = {
	sendMessage,
};
