import chalk from "chalk";
import app from "./app.js";
import config from "./config/index.js";
import { prisma } from "./lib/prisma.js";
import { seedAdmin, seedSuperAdmin } from "./utils/seed.js";

const PORT = config.port;

async function main() {
	try {
		// Connect PostgreSQL
		await prisma.$connect();
		console.log(chalk.blueBright("Prisma PostgreSQL is connected!"));

		await seedSuperAdmin();
		await seedAdmin();

		// Start Server
		app.listen(PORT, () => {
			console.log(
				chalk.greenBright(`Server is running on ${config.backend_url}`),
			);
		});
	} catch (error) {
		console.log(chalk.red("Error starting the server:"), error);

		await prisma.$disconnect();
		process.exit(1);
	}
}

main();
