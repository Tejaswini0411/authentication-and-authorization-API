# JWT Authentication and Authorization API

This project is a simple **Node.js** and **Express.js** based REST API that demonstrates **JWT (JSON Web Token) Authentication** and **Role-Based Authorization**.

Users can log in using their credentials to receive a JWT token, which is then used to access protected routes. The API includes both general authenticated routes and admin-only routes.

## Features

* User login with JWT token generation
* Protected routes using JWT middleware
* Role-based access control (Admin/User)
* Secure token verification
* REST API built with Express.js

## Technologies Used

* Node.js
* Express.js
* JSON Web Token (JWT)

## API Endpoints

| Method | Endpoint     | Description                              |
| ------ | ------------ | ---------------------------------------- |
| POST   | `/login`     | Authenticate user and generate JWT token |
| GET    | `/dashboard` | Access protected dashboard route         |
| GET    | `/admin`     | Access admin-only route                  |

## Sample Users

| Username | Password | Role  |
| -------- | -------- | ----- |
| admin    | 123      | admin |
| user     | 123      | user  |

## Run the Project

```bash
npm install
node app.js
```

The server starts on:

```text
http://localhost:5000
```
