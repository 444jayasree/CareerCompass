# CareerCompass Backend

Spring Boot REST API for the CareerCompass React frontend.

## Requirements
- Java JDK 17 or later
- Maven (or use the Maven wrapper if you add one)
- MySQL Server running locally

## 1. Create the database
Open MySQL Workbench or the MySQL command line and run:

```sql
CREATE DATABASE careercompass;
```

## 2. Configure the MySQL password
Open `src/main/resources/application.properties` and replace `YOUR_MYSQL_PASSWORD` with your local MySQL password.

Default username is `root`. Change it if your MySQL username is different.
Do not commit real passwords to GitHub.

## 3. Start the backend
Open Command Prompt in this project folder and run:

```cmd
mvn spring-boot:run
```

The API runs at `http://localhost:8080`.

## 4. Test endpoints
- `GET http://localhost:8080/api/health`
- `GET http://localhost:8080/api/careers`
- `POST http://localhost:8080/api/career-matcher/recommendations`
- `POST http://localhost:8080/api/chat`

Example matcher JSON:

```json
{
  "education": "B.Tech",
  "interest": "Technology",
  "skills": ["Java", "HTML", "CSS", "JavaScript"]
}
```

Example chat JSON:

```json
{
  "message": "How can I become a frontend developer?"
}
```

## Important
The chatbot in this starter backend uses local rule-based sample responses (`demo-rule-based`). It is not connected to an external AI model yet. Do not describe it as a live AI chatbot until an AI provider is securely configured on the backend.
