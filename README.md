# FinEdge

A robust personal finance and expense tracker REST API built with Node.js, Express, and MongoDB. Track your income and expenses, manage transactions, and gain insights into your spending patterns.

## Features

- 🔐 **User Authentication**: Secure registration and login with JWT-based authentication
- 💰 **Transaction Management**: Create, read, update, and delete financial transactions
- 📊 **Analytics & Reporting**: Get transaction summaries and analytics reports
- 🔒 **Protected Routes**: All transaction endpoints are protected with JWT authentication
- 🛡️ **Rate Limiting**: Built-in rate limiting to prevent abuse (100 requests per 15 minutes)
- 📝 **Request Logging**: Middleware for logging all incoming requests
- ✅ **Input Validation**: Validate transaction data before processing
- 🏥 **Health Check**: Monitor server and database connection status

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (with Mongoose ODM)
- **Authentication**: JSON Web Tokens (JWT) with bcrypt password hashing
- **Testing**: Jest & Supertest
- **Development**: Nodemon for hot-reloading

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB instance
- npm or yarn package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FinEdge
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory with the following variables:
   ```env
   PORT=3000
   DB_URL=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Run tests**
   ```bash
   npm test
   ```

## API Endpoints

### Health Check
- **GET** `/health` - Check server and database connection status

### User Routes
- **POST** `/users/register` - Register a new user
  - Body: `{ "email": "user@example.com", "password": "password123" }`
- **POST** `/users/login` - Login user
  - Body: `{ "email": "user@example.com", "password": "password123" }`
  - Returns: `{ "token": "jwt_token" }`

### Transaction Routes (Protected)
All transaction routes require JWT authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

- **POST** `/transactions` - Create a new transaction
  - Body: `{ "type": "income|expense", "category": "string", "amount": number, "date": "ISO_date" }`
- **GET** `/transactions` - Get all transactions for the authenticated user
  - Query params: `?type=income|expense` (optional filter)
- **GET** `/transactions/:id` - Get a specific transaction by ID
- **GET** `/transactions/summary` - Get transaction summary (total income, expenses, balance)
- **GET** `/transactions/analytics` - Get analytics report with trends and insights
- **PATCH** `/transactions/:id` - Update a transaction
  - Body: Any transaction fields to update
- **DELETE** `/transactions/:id` - Delete a transaction

## Project Structure

```
FinEdge/
├── src/
│   ├── app.js                  # Express app configuration
│   ├── server.js               # Server entry point & DB connection
│   ├── controllers/            # Route controllers
│   ├── middleware/             # Custom middleware (auth, logger, validator)
│   ├── models/                 # Mongoose models
│   ├── routes/                 # API routes
│   ├── services/               # Business logic layer
│   ├── utils/                  # Helper utilities
│   └── data/                   # Seed data or constants
├── .env                        # Environment variables
├── package.json                # Project dependencies
└── README.md                   # Project documentation
```

## Security Features

- **Password Hashing**: User passwords are hashed using bcrypt before storing
- **JWT Authentication**: Secure token-based authentication for protected routes
- **Rate Limiting**: Prevents brute force attacks and API abuse
- **CORS**: Configured to handle cross-origin requests
- **Input Validation**: Validates transaction data to prevent invalid entries

## Development

- **Start development server** (with hot-reload):
  ```bash
  npm run dev
  ```

- **Run tests**:
  ```bash
  npm test
  ```

## Error Handling

The API includes comprehensive error handling:
- 404 responses for unknown routes
- Global error handler for internal server errors
- Validation errors for invalid input
- Authentication errors for protected routes

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

ISC

## Author

Developed as part of the Airtribe Backend Cohort

---

**Note**: Remember to keep your `.env` file secure and never commit it to version control. The `.env` file contains sensitive information like database credentials and JWT secrets.
