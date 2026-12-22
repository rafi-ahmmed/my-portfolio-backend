import type { Request, Response } from "express";
import httpStatus from "http-status";
import catchAsync from "../../utils/catchAsync.js";
import sendResponse from "../../utils/sendResponse.js";
import { SkillServices } from "./skill.service.js";

const createCategory = catchAsync(async (req: Request, res: Response) => {
	const result = await SkillServices.createCategory(req.body);

	sendResponse(res, {
		statusCode: httpStatus.CREATED,
		success: true,
		message: "Skill category created successfully",
		data: result,
	});
});

const getAllCategories = catchAsync(async (_req: Request, res: Response) => {
	const result = await SkillServices.getAllCategories();

	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Skill categories fetched successfully",
		data: result,
	});
});

export const SkillControllers = {
	createCategory,
	getAllCategories,
};
