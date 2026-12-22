import z from "zod";

export const sendMessageZodSchema = z.object({
	name: z
		.string()
		.trim()
		.min(1, "Name is required")
		.max(100, "Name cannot exceed 100 characters"),
	email: z
		.string()
		.trim()
		.min(1, "Email is required")
		.email("Please enter a valid email address"),
	number: z
		.string()
		.trim()
		.max(15, "Phone number cannot exceed 15 characters")
		.regex(/^[0-9+\-\s()]*$/, "Please enter a valid phone number")
		.optional()
		.or(z.literal("")),
	message: z
		.string()
		.trim()
		.min(5, "Message is required")
		.max(2000, "Message cannot exceed 2000 characters"),
});

export type SendMessagePayload = z.infer<typeof sendMessageZodSchema>;

export const MessageValidation = {
	sendMessageZodSchema,
};
