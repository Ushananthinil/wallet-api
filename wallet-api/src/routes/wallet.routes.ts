import { Router } from "express";
import * as controller from "../controllers/wallet.controller";

const router = Router();

router.get("/:userId/balance", controller.getBalance);
router.post("/:userId/topup", controller.topUp);
router.post("/:userId/debit", controller.debit);
router.get("/:userId/transactions", controller.history);

export default router;
