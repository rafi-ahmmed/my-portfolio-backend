import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest.js";
import { SkillControllers } from "./skill.controller.js";
import { SkillValidation } from "./skill.validation.js";

const router = Router();

router.post(
	"/categories",
	validateRequest(SkillValidation.createCategoryZodSchema),
	SkillControllers.createCategory,
);

router.get("/categories", SkillControllers.getAllCategories);

export const SkillRoutes = router;
