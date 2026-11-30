# Wallet API

A small REST API built with **Node.js**, **Express** and **TypeScript** for managing a digital wallet: top-ups, debits and transaction history.

This is a personal learning project that demonstrates a clean controller-service structure, request validation and centralized error handling.

## Tech Stack

- Node.js, Express.js, TypeScript
- Zod for request validation
- In-memory storage (can be swapped for PostgreSQL)

## Features

- Top up and debit a wallet with balance checks
- Transaction history with running balance
- Input validation with clear error messages
- Centralized error handling
- Health check endpoint

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/api/v1/wallets/:userId/balance` | Get current balance |
| POST | `/api/v1/wallets/:userId/topup` | Add money. Body: `{ "amount": 500 }` |
| POST | `/api/v1/wallets/:userId/debit` | Spend money. Body: `{ "amount": 200 }` |
| GET | `/api/v1/wallets/:userId/transactions` | List transactions |

## Project Structure

```text
src/
├── controllers/   # Request and response handling
├── services/      # Business logic
├── routes/        # Route definitions
├── middlewares/   # Error handling
├── app.ts         # Express app setup
└── server.ts      # Server entry point
```

## Getting Started

```bash
git clone https://github.com/Ushananthinil/wallet-api.git
cd wallet-api
npm install
cp .env.example .env
npm run dev
```

Try it:

```bash
curl -X POST localhost:5000/api/v1/wallets/user1/topup \
  -H "Content-Type: application/json" -d '{"amount": 500}'
```

## Author

**Usha Nanthini L** · [LinkedIn](https://www.linkedin.com/in/usha-nanthini-l-057110268) · [GitHub](https://github.com/Ushananthinil)
