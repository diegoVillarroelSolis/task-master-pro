# TaskMaster Pro - MVP

## Overview

TaskMaster Pro is a minimal task management API built as an MVP using Cursor AI to assist development.

## Tech Stack

* Node.js
* Express.js
* Prisma ORM
* SQLite

## Getting Started

```bash
npm install
npx prisma migrate dev
npm run dev
```

## API Endpoints

* GET /tasks
* POST /tasks
* PUT /tasks/:id
* DELETE /tasks/:id

Supports filtering:

* GET /tasks?status=pending

## Development Approach

This project was built using AI-assisted development with Cursor. The focus was on:

* Clean architecture principles
* Maintainable code
* Incremental development

## Example Prompts Used

* Designing Prisma schema for Task entity
* Generating RESTful API endpoints with validation
* Debugging input validation issues

## Features

* Task CRUD operations
* Status-based filtering
* Input validation and error handling


# Session Prompts

1. Design a Prisma schema for a Task entity for a task management API.

   Requirements:
   - id: auto-increment primary key
   - title: string (required)
   - description: string (optional)
   - status: enum with values "pending" and "completed"
   - createdAt: timestamp (default now)

   Constraints:
   - Use SQLite as the database
   - Keep the schema minimal and clean
   - Follow best practices for naming and defaults

2. Generate a basic Express.js server structure for this project.

   Requirements:
   - Use Express with JSON middleware and CORS
   - Organize code in a simple modular way (routes, controllers if needed)
   - Add a health check endpoint (GET /)
   - Prepare the structure for adding task routes

   Keep it simple and appropriate for an MVP.

3. Implement RESTful CRUD endpoints for the Task entity using Prisma.

   Endpoints:
   - GET /tasks
   - POST /tasks
   - PUT /tasks/:id
   - DELETE /tasks/:id

   Requirements:
   - Validate request inputs
   - Handle errors properly with appropriate HTTP status codes
   - Return consistent JSON responses
   - Keep the logic clean and readable

4. Explain this Prisma error in simple terms and suggest how to fix it safely for a development environment.

   Error:
   Drift detected: Your database schema is not in sync with your migration history.

5. What are the possible ways to fix this Prisma drift issue?

   Explain:
   - When to use migrate reset
   - When not to use it
   - Best option for an MVP project using SQLite

6. Give me the exact commands to safely fix this issue in a local development environment using SQLite.

   Assume I don't need to preserve data.
