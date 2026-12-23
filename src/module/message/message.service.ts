import config from "../../config/index.js";
import { prisma } from "../../lib/prisma.js";
import { sentEmail } from "../../utils/sentEmail.js";
import type { SendMessagePayload } from "./message.validation.js";

const sendMessage = async (payload: SendMessagePayload) => {
	const saved = await prisma.contactMessage.create({
		data: {
			name: payload.name,
			email: payload.email,
			number: payload.number || null,
			message: payload.message,
		},
	});

	// Send notification email (best-effort; message is already saved)
	try {
		await sentEmail(
			"portfolio-contact.ejs",
			{
				sender: {
					name: payload.name,
					email: payload.email,
					number: payload.number || null,
					phone: payload.number || null,
					message: payload.message,
				},
				submittedAt: new Date().toLocaleString("en-US", {
					dateStyle: "medium",
					timeStyle: "short",
				}),
			},
			"rafi.ahmmed920@gmail.com",
			`New portfolio message from ${payload.name}`,
			{ replyTo: payload.email },
		);
	} catch (error) {
		console.error("Failed to send contact email:", error);
	}

	return saved;
};

export const MessageServices = {
	sendMessage,
};
