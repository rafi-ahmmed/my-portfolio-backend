import z from "zod";

const loginZodSchema = z.object({
	email: z.string().email("Not a valid email"),
	password: z.string().min(6, "Password must be at least 6 characters"),
});

export type loginPayload = z.infer<typeof loginZodSchema>;

export const AuthValidation = { loginZodSchema };
