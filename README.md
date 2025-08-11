# CRUD Operations with TypeORM and MongoDB

A TypeScript Express.js application demonstrating CRUD (Create, Read, Update, Delete) operations using TypeORM with MongoDB.

## 📋 Table of Contents

- [Overview](#overview)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Setup and Installation](#setup-and-installation)
- [Database Configuration](#database-configuration)
- [Entity Definition](#entity-definition)
- [CRUD Operations](#crud-operations)
- [API Endpoints](#api-endpoints)
- [Usage Examples](#usage-examples)
- [Scripts](#scripts)

## 🔍 Overview

This project demonstrates how to implement CRUD operations using TypeORM with MongoDB in a TypeScript Express.js application. It includes a complete setup for managing blog posts with create, read, update, and delete functionality.

## 🛠 Technologies Used

- **TypeScript** - Type-safe JavaScript
- **Express.js** - Web framework for Node.js
- **TypeORM** - Object-Relational Mapping library
- **MongoDB** - NoSQL database
- **Node.js** - JavaScript runtime environment

## 📁 Project Structure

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

## ⚙️ Setup and Installation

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

