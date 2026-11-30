import { Request, Response } from "express";
import { z } from "zod";
import * as walletService from "../services/wallet.service";

const amountSchema = z.object({
  amount: z.number().positive().max(1_000_000),
});

export const getBalance = (req: Request, res: Response) => {
  res.json({ userId: req.params.userId, balance: walletService.getBalance(req.params.userId) });
};

export const topUp = (req: Request, res: Response) => {
  const { amount } = amountSchema.parse(req.body);
  res.status(201).json(walletService.topUp(req.params.userId, amount));
};

export const debit = (req: Request, res: Response) => {
  const { amount } = amountSchema.parse(req.body);
  res.status(201).json(walletService.debit(req.params.userId, amount));
};

export const history = (req: Request, res: Response) => {
  res.json(walletService.history(req.params.userId));
};
