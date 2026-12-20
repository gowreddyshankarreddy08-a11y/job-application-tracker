# Job Application Tracker

A beginner-friendly Java 17 and Spring Boot REST API project for tracking job applications. Built as a learning and portfolio project for Java/Spring Boot fresher interviews.

## Features
- Add, view, update and delete job applications (CRUD)
- Search applications by company name
- Track status: `APPLIED`, `INTERVIEW`, `OFFER`, `REJECTED`
- Validate required fields
- Persist records locally using H2 file database

## Tech stack
Java 17 · Spring Boot 3.4.5 · Spring Web · Spring Data JPA · Hibernate · H2 · Jakarta Validation · Maven

## Architecture
`REST Client → Controller → Service → Repository → H2 Database`

- **Controller:** handles HTTP requests.
- **Service:** contains business logic.
- **Repository:** performs persistence operations.
- **Model:** maps Java objects to database tables.

## Run locally
1. Install JDK 17 and Maven.
2. Open this folder in IntelliJ IDEA, Eclipse or VS Code.
3. Run `mvn spring-boot:run` from the project root, or run `JobTrackerApplication.java` from your IDE.
4. The API starts at `http://localhost:8080`.

## API endpoints

Base URL: `http://localhost:8080/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | List all applications |
| GET | `/api/applications/{id}` | Get one application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/{id}` | Update an application |
| DELETE | `/api/applications/{id}` | Delete an application |
| GET | `/api/applications/search?company=Google` | Search by company |

### Sample POST request
Send to `POST http://localhost:8080/api/applications` with `Content-Type: application/json`:

```json
{
  "companyName": "Google",
  "jobRole": "Java Developer",
  "jobLocation": "Hyderabad",
  "appliedDate": "2026-12-20",
  "status": "APPLIED",
  "jobLink": "https://careers.google.com/",
  "notes": "Applied through company careers page"
}
```

## H2 console
Open `http://localhost:8080/h2-console` while the app is running.

- JDBC URL: `jdbc:h2:file:./data/jobtracker`
- Username: `sa`
- Password: leave blank

The local `data/` directory is excluded from Git.

## Project structure
```text
src/main/java/com/example/jobtracker/
├── JobTrackerApplication.java
├── controller/JobApplicationController.java
├── model/JobApplication.java
├── model/ApplicationStatus.java
├── repository/JobApplicationRepository.java
└── service/JobApplicationService.java
```

## Concepts demonstrated
- Spring Boot auto-configuration
- REST API design and HTTP methods
- Layered architecture
- Constructor-based dependency injection
- JPA entity mapping and Hibernate
- Spring Data `JpaRepository`
- Request validation
- Maven dependency management

## Resume description
**Job Application Tracker | Java 17, Spring Boot, Spring Data JPA, REST API, H2**
- Developed a backend application to manage and track job applications.
- Implemented REST APIs for creating, viewing, updating, deleting and searching application records.
- Used Spring Data JPA and Hibernate for persistence with an H2 database.
- Applied layered architecture and request validation for maintainable code.

## Future enhancements
Frontend with HTML/CSS/JavaScript, MySQL migration, Spring Security login, pagination, integration tests and cloud deployment.

> Educational project: authentication, authorization, frontend and production database configuration are not included.
