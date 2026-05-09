import cors from "cors";
import express from "express";
import swaggerUi from "swagger-ui-express";
import { alertRoutes } from "./routes/alertRoutes.js";
import { clientRoutes } from "./routes/clientRoutes.js";
import { commerceRoutes } from "./routes/commerceRoutes.js";
import { dashboardRoutes } from "./routes/dashboardRoutes.js";
import { redemptionRoutes } from "./routes/redemptionRoutes.js";
import { rewardRoutes } from "./routes/rewardRoutes.js";
import { visitRoutes } from "./routes/visitRoutes.js";
import { errorHandler } from "./http.js";
import { swaggerSpec } from "./swagger.js";

export function createApp() {
  const app = express();
  const corsOrigin = process.env.CORS_ORIGIN ?? "*";

  app.use(
    cors({
      origin: corsOrigin === "*" ? true : corsOrigin
    })
  );
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ ok: true, service: "loyalty-demo-backend" });
  });

  app.get("/docs.json", (_req, res) => {
    res.json(swaggerSpec);
  });
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  app.use("/commerces", commerceRoutes);
  app.use(clientRoutes);
  app.use(rewardRoutes);
  app.use(visitRoutes);
  app.use(redemptionRoutes);
  app.use(alertRoutes);
  app.use(dashboardRoutes);

  app.use(errorHandler);

  return app;
}
