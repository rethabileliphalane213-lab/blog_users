# The Full-Stack Journal - User Frontend

This repository contains the **user-facing frontend** for **The Full-Stack Journal**, a full-stack blogging platform built with React.

This application is the reader-facing side of the platform. Users can browse published blog posts, read individual articles, and interact with them through comments.

The frontend communicates with a separate Express.js REST API that handles authentication, authorization, blog posts, comments, database operations, and file management.

## Features

### 📰 Blog Posts

Users can:

- View published blog posts
- Read individual articles
- View post images
- View published post videos

The frontend retrieves blog content from the backend API rather than storing the blog data directly in the React application.

### 💬 Comments

Authenticated users can interact with blog posts through comments.

- Add comments
- View comments
- Edit their own comments
- Delete their own comments

Comment ownership is enforced by the backend so users can only modify or delete their own comments.

### 🔐 Authentication

The application communicates with the backend authentication system to allow users to:

- Register an account
- Sign in
- Maintain an authenticated session using JWT
- Access protected functionality

JWTs are included in authenticated API requests using the `Authorization` header.

```http
Authorization: Bearer <token>
```

### 👤 User Authorization

The application supports different user roles.

Regular users can access the reader-facing functionality and manage their own comments, while administrative operations are protected by the backend.

Authorization is enforced by the API rather than relying only on frontend restrictions.

### ⏳ Loading States

Loading states are implemented throughout the application to provide feedback while API requests are being processed.

This prevents users from clicking an action and being left wondering whether the application is responding.

## Tech Stack

### Frontend

- React
- JavaScript
- Tailwind CSS
- React Router
- React Spinners

### Backend

- Node.js
- Express.js
- REST API

### Database

- PostgreSQL
- Prisma

### Authentication

- JWT
- bcrypt

### File Storage

- Supabase Storage

### Deployment

- Vercel

## Application Architecture

The user frontend communicates with the Express.js backend through REST API requests.

```text
┌─────────────────────────┐
│     User Frontend       │
│         React           │
│     Tailwind CSS        │
└────────────┬────────────┘
             │
             │ REST API
             ▼
┌─────────────────────────┐
│     Express Backend     │
│        Node.js          │
└────────────┬────────────┘
             │
       ┌─────┴─────┐
       ▼           ▼
 PostgreSQL    Supabase
  + Prisma      Storage
```

The frontend is responsible for the user interface and communicating with the API, while the backend handles authentication, authorization, validation, business logic, and database operations.

## Environment Variables

Create a `.env` file in the project root.

Example:

```env
VITE_BACKEND_URL=your_backend_api_url
```

The actual environment variable value should not be committed to the repository if it contains sensitive information.

## Running Locally

Clone the repository:

```bash
git clone https://github.com/rethabileliphalane213-lab/blog_users.git
```

Move into the project directory:

```bash
cd blog_users
```

Install dependencies:

```bash
npm install
```

Create a `.env` file and configure the backend URL:

```env
VITE_BACKEND_URL=http://localhost:4000
```

Start the development server:

```bash
npm run dev
```

The React application will be available through the local Vite development server.

## Backend

This frontend requires the **The Full-Stack Journal backend API** to provide authentication, blog posts, comments, and other server-side functionality.

### Backend Repository

https://github.com/rethabileliphalane213-lab/blog

### Backend Responsibilities

The backend handles:

- User authentication
- JWT verification
- Role-based authorization
- Blog post CRUD operations
- Comments
- Comment ownership
- PostgreSQL database operations
- Image and video uploads
- Password recovery

## Related Repositories

### Admin Frontend

https://github.com/rethabileliphalane213-lab/blog_owner

The admin frontend is used to manage blog content.

### Backend

https://github.com/rethabileliphalane213-lab/blog

The Express.js API used by both frontends.

## Live Application

**User Frontend:**

https://blog-users.vercel.app

> Replace the URL above if your deployed user frontend uses a different Vercel URL.

## Project Purpose

The user frontend is one part of **The Full-Stack Journal**, which was designed as a complete full-stack application rather than a single React project.

The platform consists of separate frontends for different responsibilities:

- **Admin frontend:** Manage blog content.
- **User frontend:** Read and interact with published content.
- **Backend:** Handle authentication, authorization, API requests, business logic, and database operations.

The project also became the foundation for **The Full-Stack Journal**, where future development projects will be documented through posts covering the features implemented, problems encountered, debugging processes, and solutions.

## Project Status

The core blog platform is complete.

The platform currently supports:

- Authentication
- Authorization
- Blog post CRUD
- Image uploads
- Optional video uploads
- Password recovery
- User comments
- Editing and deleting owned comments
- Separate admin and user frontends
- Loading states
- Deployment



Development updates, implementation details, problems encountered, and solutions will be documented on the blog as the project progresses.

## Author

Built as part of my full-stack development journey while working through **The Odin Project**.
