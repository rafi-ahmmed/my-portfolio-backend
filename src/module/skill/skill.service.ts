import httpStatus from "http-status";
import AppError from "../../errors/appError.js";
import { prisma } from "../../lib/prisma.js";
import type { CreateCategoryPayload } from "./skill.validation.js";

const createCategory = async (payload: CreateCategoryPayload) => {
	const exists = await prisma.skillCategory.findUnique({
		where: { name: payload.name },
	});

	if (exists) {
		throw new AppError(httpStatus.CONFLICT, "Category already exists");
	}

	const category = await prisma.skillCategory.create({
		data: {
			name: payload.name,
		},
	});

	return category;
};

const getAllCategories = async () => {
	return prisma.skillCategory.findMany({
		include: { skills: true },
		orderBy: { createdAt: "desc" },
	});
};

export const SkillServices = {
	createCategory,
	getAllCategories,
};
