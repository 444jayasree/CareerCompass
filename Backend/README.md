# CareerCompass Backend

Spring Boot REST API + MySQL. The chatbot is a free rule-based career guidance assistant; no paid AI API key is required.

## Requirements
- JDK 21 or newer
- Apache Maven 3.9+
- MySQL Server 8+

## Database
The app connects to MySQL database `careercompass` and creates it automatically when the MySQL account has permission. Otherwise run:

```sql
CREATE DATABASE careercompass;
```

## Run on Windows
Set your database password only in your local terminal (do not commit it):

```cmd
set DB_USERNAME=root
set DB_PASSWORD=YOUR_MYSQL_PASSWORD
"C:\Program Files\Apache\apache-maven-3.10.3\bin\mvn.cmd" spring-boot:run
```

Or double-click `run-backend.bat` if Maven is installed at the path used in that file.

If `mvn` is recognized on your computer, you can use `mvn spring-boot:run`.

## Test
Open:
- http://localhost:8080/api/health
- http://localhost:8080/api/careers

Expected health response:
`{"application":"CareerCompass Backend","status":"ok"}`

## API endpoints
- `GET /api/health`
- `GET /api/careers`
- `POST /api/career-matcher/recommendations`
- `POST /api/assessment`
- `POST /api/chat`

Example matcher JSON:
```json
{"education":"B.Tech","interest":"Technology","skills":["Java","Python"]}
```

## Security note
Do not upload passwords, API keys or production database credentials to GitHub. For a public deployment, use environment variables and a managed database with restricted credentials.
