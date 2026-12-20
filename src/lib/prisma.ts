import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";

import config from "../config/index.js";
import { PrismaClient } from "../../prisma/generated/prisma/client.js";

const connectionString = config.database_url;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

export { prisma };
