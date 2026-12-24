@echo off
title CareerCompass Backend
echo CareerCompass database connection
set /p DB_PASSWORD=Enter your MySQL root password:
echo.
echo Starting Spring Boot on http://localhost:8080
"C:\Program Files\Apache\apache-maven-3.10.3\bin\mvn.cmd" spring-boot:run
pause
