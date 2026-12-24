# Event & Ticket Booking Platform

A scalable and modular backend application for managing community events, ticket reservations, and role-based event organization.

## Project Overview

The Event & Ticket Booking Platform is designed to simplify event management and ticket booking. Organizers can create and manage events, while attendees can browse events, book tickets, and manage their reservations.

The system provides secure authentication, role-based authorization, dynamic event management, and automatic seat inventory management using PostgreSQL.

## Features

- User Registration and Login
- JWT-based Authentication
- Role-based Authorization (RBAC)
- Create, Read, Update, and Delete Events (CRUD)
- Search Events
- Event Details with Organizer Information
- Ticket Booking System
- Booking Cancellation
- Automatic Available Seat Management
- Automatic Booking Price Calculation
- Input Validation and Error Handling
- PostgreSQL Database Integration
- Secure Password Hashing with bcrypt

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript Runtime |
| Express.js | Backend Framework |
| TypeScript | Programming Language |
| PostgreSQL | Relational Database |
| JWT | Authentication |
| bcrypt | Password Hashing |
| dotenv | Environment Management |

## Important Links


✅ GitHub Repo (Public): https://github.com/hassan8822/Event-and--Ticket--management-2     
✅ Live Deployment (Public): https://ph-event-api.vercel.app/
✅ Interview Video (Public):  https://drive.google.com/file/d/1b6DF8m9GgaIvWCwNDPXbN28y0TdS_h6i/view?usp=drivesdk


## Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd YOUR_PROJECT_FOLDER
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

Use your actual database connection string and a strong JWT secret.

### 5. Run the Development Server

```bash
npm run dev
```

The server will start on your configured port.

## Authentication & Authorization

The platform uses JWT-based authentication to secure protected API endpoints.

There are two user roles:

### Attendee

- Register and log in.
- Browse and search all available events.
- View event details and organizer information.
- Book tickets with automatic seat availability validation.
- View personal booking history.
- Cancel personal bookings.

### Organizer

- Register and log in.
- Browse and search events.
- Create new events.
- Update their own events.
- Delete their own events.
- Cannot book tickets for their own events.

**Note:** All events are publicly visible. The platform does not implement a draft or published event status.

## API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/v1/auth/signup` | Register a new user | Public |
| POST | `/api/v1/auth/login` | Login user | Public |

### Events

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/v1/events` | Create an event | Organizer |
| GET | `/api/v1/events` | Get all events | Public |
| GET | `/api/v1/events/:id` | Get event details | Public |
| PATCH | `/api/v1/events/:id` | Update an event | Event Owner |
| DELETE | `/api/v1/events/:id` | Delete an event | Event Owner |

### Bookings

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/v1/bookings` | Book tickets | Attendee |
| GET | `/api/v1/bookings` | Get personal bookings | Authenticated User |
| PATCH | `/api/v1/bookings/:id/cancel` | Cancel a booking | Booking Owner |

## Challenges & Solutions

During development, I faced several challenges related to authentication, database operations, dynamic queries, and booking management.

### 1. Dynamic SQL Query for Updating Events

**Problem:**

While implementing the Update Event API, I faced difficulties updating only the fields provided in the request body without overwriting existing database values.

**Solution:**

I used JavaScript's `Object.entries()` method to iterate over the provided request body properties.

Then, I dynamically generated SQL `SET` clauses and assigned parameterized values (`$1`, `$2`, etc.).

This allowed the API to update only the requested fields using the HTTP PATCH method.

**What I Learned:**

- Using `Object.entries()` to iterate over object properties.
- Building dynamic SQL UPDATE queries.
- Using parameterized queries to prevent SQL injection.
- Implementing partial updates with HTTP PATCH.

### 2. Booking Cancellation & Seat Management

**Problem:**

Managing available seats during booking cancellation was challenging. The system needed to ensure that cancelled tickets were returned to the event's available seat inventory.

**Solution:**

I implemented booking cancellation logic that updates the booking status and restores the corresponding number of available seats.

**What I Learned:**

- Managing related database records.
- Updating event seat availability.
- Implementing booking cancellation logic.
- Maintaining data consistency between bookings and events.





## Author

**Rakibul Hassan Rafi**

BSc Student in Information & Communication Engineering  
Aspiring Software Engineer

- GitHub: [hassan8822](https://github.com/hassan8822)
- LinkedIn: [Rakibul Hassan Rafi](https://linkedin.com/in/rakibul-rafi-189339294/)

---

If you find this project useful, feel free to explore the repository and share your feedback.

**Thank you for visiting!**