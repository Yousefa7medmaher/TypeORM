# Course Management API

A RESTful API built with TypeScript and Express.js for managing courses with full CRUD operations.

## Tech Stack

- **TypeScript** - Type-safe JavaScript
- **Express.js** - Web framework for Node.js
- **TypeORM** - Object-Relational Mapping for TypeScript
- **PostgreSQL** - Database
- **Node.js** - Runtime environment

## Description

This API provides endpoints to create, read, update, and delete courses. Each course contains information like title, description, category, price, and active status. The application uses TypeORM for database operations and follows RESTful API conventions.

## Getting Started

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Server runs on: `http://localhost:3011`

## API Endpoints

- `GET /api/getallCourses` - Get all courses
- `POST /api/addCourse` - Create new course
- `PUT /api/updateCourse/:id` - Update course by ID
- `DELETE /api/deleteCourse/:id` - Delete course by ID
