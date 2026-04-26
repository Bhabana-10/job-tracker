# Job Tracker Web Application

A full-stack web application to manage and track job applications.

## Tech Stack
- Java, Spring Boot
- HTML, CSS, JavaScript
- MySQL

## Features
- Add, edit, delete job applications
- Track status (Applied, Interview, Offer, Rejected)
- Dashboard with counts
- Filter by status

## API Endpoints
- GET /api/jobs
- POST /api/jobs
- PUT /api/jobs/{id}
- DELETE /api/jobs/{id}

## Project Structure
- src/main/java → Backend
- src/main/resources/static → Frontend
- application.properties → DB config

## ▶️ How to Run
1. Clone the repository
2. Open in VS Code
3. Run:  .\mvnw.cmd spring-boot:run
4. Open: http://localhost:8081

## Note
This is a single-user application and does not include authentication.
