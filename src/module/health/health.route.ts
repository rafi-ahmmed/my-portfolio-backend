import { Router } from "express";
import { prisma } from "../../lib/prisma.js";


const router = Router();

router.get("/", async (_req, res) => {
  const services: Record<string, { status: string }> = {};

  // PostgreSQL Health Check
  try {
    await prisma.$queryRaw`SELECT 1`;

    services.database = {
      status: "connected",
    };
  } catch {
    services.database = {
      status: "disconnected",
    };
  }

  const isHealthy = Object.values(services).every(
    (service) => service.status === "connected",
  );

  return res.status(isHealthy ? 200 : 503).json({
    success: isHealthy,
    status: isHealthy ? "healthy" : "unhealthy",
    services,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

export const HealthRoute = router;