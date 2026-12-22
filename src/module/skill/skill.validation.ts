import z from "zod";

const createCategoryZodSchema = z.object({
	name: z.string().min(1, "Category name is required"),
});

export type CreateCategoryPayload = z.infer<typeof createCategoryZodSchema>;

export const SkillValidation = {
	createCategoryZodSchema,
};
