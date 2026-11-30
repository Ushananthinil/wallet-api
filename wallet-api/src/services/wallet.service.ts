import { randomUUID } from "crypto";

export type TxType = "TOPUP" | "DEBIT";

export interface Transaction {
  id: string;
  type: TxType;
  amount: number;
  balanceAfter: number;
  createdAt: string;
}

interface Wallet {
  userId: string;
  balance: number;
  transactions: Transaction[];
}

export class AppError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

// In-memory store (swap for PostgreSQL in a real deployment)
const wallets = new Map<string, Wallet>();

const getOrCreate = (userId: string): Wallet => {
  let wallet = wallets.get(userId);
  if (!wallet) {
    wallet = { userId, balance: 0, transactions: [] };
    wallets.set(userId, wallet);
  }
  return wallet;
};

const record = (wallet: Wallet, type: TxType, amount: number): Transaction => {
  const tx: Transaction = {
    id: randomUUID(),
    type,
    amount,
    balanceAfter: wallet.balance,
    createdAt: new Date().toISOString(),
  };
  wallet.transactions.push(tx);
  return tx;
};

export const getBalance = (userId: string) => getOrCreate(userId).balance;

export const topUp = (userId: string, amount: number) => {
  const wallet = getOrCreate(userId);
  wallet.balance += amount;
  return record(wallet, "TOPUP", amount);
};

export const debit = (userId: string, amount: number) => {
  const wallet = getOrCreate(userId);
  if (wallet.balance < amount) throw new AppError(400, "Insufficient balance");
  wallet.balance -= amount;
  return record(wallet, "DEBIT", amount);
};

export const history = (userId: string) => getOrCreate(userId).transactions;
