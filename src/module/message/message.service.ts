import path from "node:path";
import ejs from "ejs";
import config from "../../config/index.js";
import { prisma } from "../../lib/prisma.js";
import resend from "../../lib/resend.js";
import type { SendMessagePayload } from "./message.validation.js";

const sendMessage = async (payload: SendMessagePayload) => {
	const saved = await prisma.contactMessage.create({
		data: {
			name: payload.name,
			email: payload.email,
			message: payload.message,
		},
	});

	// Send notification email (best-effort; message is already saved)
	try {
		const templatePath = path.resolve(
			process.cwd(),
			"src/templates/portfolio-contact.ejs",
		);

		const html = await ejs.renderFile(templatePath, {
			sender: {
				name: payload.name,
				email: payload.email,
				phone: null,
				message: payload.message,
			},
			submittedAt: new Date().toLocaleString("en-US", {
				dateStyle: "medium",
				timeStyle: "short",
			}),
		});

		await resend.emails.send({
			from: config.email_sender || "Portfolio <onboarding@resend.dev>",
			to: "rafi.ahmmed920@gmail.com",
			subject: `New portfolio message from ${payload.name}`,
			html,
			replyTo: payload.email,
		});
	} catch (error) {
		console.error("Failed to send contact email:", error);
	}

	return saved;
};

export const MessageServices = {
	sendMessage,
};
