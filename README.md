# FIS - Backend

Node.js/Express REST API for the **Personal Finance Insight System**.

## API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login, get JWT |
| POST | `/api/expenses` | JWT | Add expense |
| GET | `/api/expenses` | JWT | Get all expenses |
| DELETE | `/api/expenses/:id` | JWT | Delete expense |
| GET | `/api/insights` | JWT | Get financial insights |
| GET | `/health` | No | Health check |

## Quick Start

```bash
git clone https://github.com/your-org/FIS-Backend.git
cd FIS-Backend
cp .env.example .env   # Fill in your values
npm install
npm run dev
```

## Tech Stack

- **Runtime**: Node.js 18 LTS
- **Framework**: Express.js
- **Database**: Azure CosmosDB (via @azure/cosmos SDK)
- **Auth**: JWT (jsonwebtoken)
- **Security**: Helmet, CORS, express-rate-limit

## Deployment Target

Deploys to Azure App Service: **`MobileAppAPI`**
Key Vault: **`MobileAppKeyVault`**
CosmosDB: **`MobileAppCosmosDB`**
