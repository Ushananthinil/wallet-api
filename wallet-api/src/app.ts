import express from "express";
import walletRoutes from "./routes/wallet.routes";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use(express.json());
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/v1/wallets", walletRoutes);
app.use(errorHandler);

export default app;
