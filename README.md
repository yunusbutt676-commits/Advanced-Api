# Advanced Project Management API

A full-featured, multi-tenant, role-based project management RESTful API built with Node.js, Express, and MongoDB.  
Supports real-time notifications via Server-Sent Events (SSE) and secure JWT authentication with role-based authorization.

---

## Features

- **User Authentication & Authorization**  
  Secure registration and login with JWT tokens and bcrypt password hashing.  
  Roles: `admin` and `user` with fine-grained permissions.

- **Multi-Tenant Architecture**  
  Supports multiple tenants (organizations) with data isolation.

- **Project Management**  
  Create, update, delete projects scoped by tenant.  
  Role-based project access: owner, editor, viewer.

- **Task Management**  
  Assign tasks to users with deadlines and status tracking.

- **Real-time Notifications**  
  SSE endpoint for live notifications push to connected clients.

- **Robust API Design**  
  Versioned endpoints, centralized error handling, and CORS enabled.

---

## Technologies Used

- Node.js & Express.js  
- MongoDB & Mongoose  
- JWT for authentication  
- bcryptjs for password hashing  
- Multer for file uploads  
- Server-Sent Events (SSE) for real-time notifications

---

## Getting Started

### Prerequisites

- Node.js (v18+)  
- MongoDB instance (local or cloud)  
- Postman or any API client for testing

### Installation

```bash
git clone https://github.com/yunusbutt676-commits/Advanced-Api.git
cd Advanced-Api
npm install
