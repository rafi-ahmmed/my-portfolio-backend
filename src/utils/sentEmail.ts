import ejs from "ejs";
import path from "path";
import config from "../config/index.js";
import resend from "../lib/resend.js";

interface SendEmailOptions {
	replyTo?: string;
	from?: string;
}

export const sentEmail = async (
	templateName: string,
	templateData: Record<string, unknown>,
	to: string,
	subject: string,
	options?: SendEmailOptions,
) => {
	const template_path = path.join(
		process.cwd(),
		`src/templates/${templateName}`,
	);

	const html = await ejs.renderFile(template_path, templateData);

	const configuredFrom = config.email_sender || "";
	// Resend requires a verified domain; gmail.com senders aren't verifiable there.
	const from =
		options?.from ||
		(configuredFrom && !configuredFrom.toLowerCase().includes("gmail.com")
			? configuredFrom
			: "Portfolio <onboarding@resend.dev>");

	const { error } = await resend.emails.send({
		from,
		to,
		subject,
		html,
		...(options?.replyTo ? { replyTo: options.replyTo } : {}),
	});

	if (error) {
		throw new Error(error.message);
	}
};
