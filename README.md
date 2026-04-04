# 💳 Banking API

A RESTful banking API built with Node.js, Express, and MongoDB.  
Supports user registration, authentication, deposits, withdrawals, and transaction history.

## 🚀 Tech Stack

- **Runtime:** Node.js (ESM)
- **Framework:** Express.js
- **Database:** MongoDB + Mongoose

## 📁 Project Structure

\`\`\`
├── main.js
├── app.controller.js
├── config/
│   └── env.service.js
├── database/
│   ├── connection.js
│   └── models/
│       ├── user.model.js
│       └── transaction.model.js
└── modules/
    ├── users/
    │   ├── user.controller.js
    │   └── user.service.js
    └── transactions/
        ├── transaction.controller.js
        └── transaction.service.js
\`\`\`

## ⚙️ Environment Variables

Create a `.env` file in the root:

\`\`\`env
PORT=3000
DATABASE_USER=your_user
DATABASE_PASSWORD=your_password
DATABASE_NAME=your_db_name
DATABASE_CLUSTER_NAME=your_cluster
\`\`\`

## 📡 API Endpoints

### Users — `/api/users`

| Method | Endpoint    | Description       |
|--------|-------------|-------------------|
| POST   | `/signup`   | Register new user |
| POST   | `/login`    | Login user        |

### Account — `/api/account`

| Method | Endpoint                    | Description              |
|--------|-----------------------------|--------------------------|
| POST   | `/deposit`                  | Deposit funds            |
| POST   | `/withdraw`                 | Withdraw funds           |
| GET    | `/balance/:userId`          | Get user balance         |
| GET    | `/transactions/:userId`     | Get transaction history  |

## 🔧 Getting Started

\`\`\`bash
npm install
node main.js
\`\`\`

## ⚠️ Known Limitations

- Passwords are stored as plain text — hashing with bcrypt is planned
- No authentication middleware on account routes yet
- No input validation layer
\`\`\`