# Job Application Tracker

A full-stack Java 17, Spring Boot, and modern web application for tracking job applications. Built as a learning and portfolio project for Java/Spring Boot fresher interviews.

## Live Website (GitHub Pages)
Once GitHub Pages is enabled in your repository settings (**Settings → Pages → Source: GitHub Actions**), your live website will be available at:

`https://gowreddyshankarreddy08-a11y.github.io/job-application-tracker/`

> **How dual-mode works:** When hosted on GitHub Pages, the website automatically runs in **Browser Demo Mode** (`localStorage` with realistic sample data) so every feature works interactively with zero backend setup. When run locally with Spring Boot (`http://localhost:8080`), it automatically switches to **Live Spring Boot API Mode** persisted in H2.

## Features
- **Interactive Dashboard:** KPI cards, monthly application velocity chart, clickable status donut chart, pipeline conversion funnel, and smart follow-up queue
- **Applications Table:** Instant search, status pill filters, location filter, sorting, inline status updates, detail slide-over drawer, and delete with undo
- **Kanban Board:** Drag-and-drop cards across `APPLIED`, `INTERVIEW`, `OFFER`, and `REJECTED` columns (plus quick-move dropdown for mobile)
- **Analytics Insights:** Top hiring locations, weekday activity chart, popular roles, and stage summary matrix
- **Light & Dark Mode:** Clean responsive layout for desktop, tablet, and mobile
- **Backup & Settings:** CSV/JSON export, JSON import, demo data reset, and custom Spring Boot API URL connector
- **Backend REST API:** Full CRUD, company search, field validation, CORS support, and H2 file persistence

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
4. Open `http://localhost:8080` in your browser to use the full website connected to the Spring Boot REST API and H2 database.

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
.github/workflows/pages.yml
src/main/java/com/example/jobtracker/
├── JobTrackerApplication.java
├── controller/ApiExceptionHandler.java
├── controller/JobApplicationController.java
├── model/JobApplication.java
├── model/ApplicationStatus.java
├── repository/JobApplicationRepository.java
└── service/JobApplicationService.java
src/main/resources/static/
├── index.html
├── styles.css
├── app.js
└── favicon.svg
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
MySQL/PostgreSQL migration, Spring Security login, pagination, integration tests, and cloud deployment of the Spring Boot API.

> Educational project: authentication, authorization, and production database configuration are not included.
