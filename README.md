# QuickBite

QuickBite is a food ordering application that allows customers to browse restaurants, place orders, view their orders, and update order status.

## Features

- Customer login
- Customer creation
- View restaurants
- Create food orders
- View customer's orders
- Update order status
- MongoDB Atlas database
- REST API
- Authentication middleware
- Request logging middleware
- Error handling

## Technology Stack

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- CORS
- dotenv

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Postman / Browser

## Project Structure

```text
quickbite/
│
├── backend/
│   ├── middleware/
│   │   ├── authGuard.js
│   │   └── requestLogger.js
│   │
│   ├── models/
│   │   ├── Customer.js
│   │   ├── Restaurant.js
│   │   └── Order.js
│   │
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── .gitignore
└── README.md