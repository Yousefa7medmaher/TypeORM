<p align="center"><img src="./.github/assets/header.svg" width="100%" alt="TypeORM with MongoDB. A minimal TypeScript API that shows create, read, update and delete through TypeORM."/></p>

A TypeScript Express.js application demonstrating CRUD (Create, Read, Update, Delete) operations using TypeORM with MongoDB.

## <img src="./.github/assets/icon-overview.svg" width="30" align="top" alt=""/> Overview

This project demonstrates how to implement CRUD operations using TypeORM with MongoDB in a TypeScript Express.js application. It includes a complete setup for managing blog posts with create, read, update, and delete functionality.

## <img src="./.github/assets/icon-tech.svg" width="30" align="top" alt=""/> Technologies Used

- **TypeScript** - Type-safe JavaScript
- **Express.js** - Web framework for Node.js
- **TypeORM** - Object-Relational Mapping library
- **MongoDB** - NoSQL database
- **Node.js** - JavaScript runtime environment

## <img src="./.github/assets/icon-structure.svg" width="30" align="top" alt=""/> Project Structure

```
src/
├── Controllers/
│   └── postController.ts    # CRUD operations for posts
├── config/
│   └── db.ts               # Database configuration
├── entities/
│   └── Post.ts             # Post entity definition
├── routes/
├── utils/
└── index.ts                # Application entry point
```

## <img src="./.github/assets/icon-install.svg" width="30" align="top" alt=""/> Setup and Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-ts-express-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   MONGO_URI=mongodb://localhost:27017/your-database-name
   PORT=3000
   ```

4. **Build and run the application**
   ```bash
   # Development mode
   npm run dev

   # Production build
   npm run build
   npm start
   ```
