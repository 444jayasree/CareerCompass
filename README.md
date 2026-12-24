# CareerCompass – AI Career Guidance Chatbot

An intelligent career guidance platform designed to help students and job seekers explore career opportunities, identify suitable career paths, assess their skills, and receive personalized career guidance.

## About the Project

CareerCompass is a web-based career guidance application that helps users make informed career decisions based on their interests, skills, and preferences.

The platform provides career exploration, career matching, self-assessment, career guidance through a chatbot, and career comparison in one place.

## Features

### 1. Explore Careers
- Browse different career opportunities.
- View career descriptions, required skills, and learning roadmaps.
- Explore multiple career domains.

### 2. Career Matcher
- Find suitable career options based on user interests and skills.
- Get relevant career recommendations.

### 3. Career Assessment
- Evaluate skills, interests, and career preferences.
- Understand personal strengths and suitable career directions.

### 4. Career Advisor Chat
- Interact with a career guidance chatbot.
- Ask career-related questions.
- Receive helpful career guidance.

### 5. Compare Careers
- Compare different career options.
- Understand differences in skills, requirements, and career paths.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Java
- Spring Boot
- REST APIs
- Maven

### Database
- MySQL

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman

## Project Structure

```text
CareerCompass/
│
├── Backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── pom.xml
│   └── run-backend.bat
│
├── Frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── .env.example
│
├── screenshots/
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following before running the project:

- Java JDK
- Node.js and npm
- MySQL Server
- Maven

### 1. Clone the Repository

```bash
git clone https://github.com/444jayasree/CareerCompass.git
cd CareerCompass
```

### 2. Configure the Database

Create a MySQL database:

```sql
CREATE DATABASE careercompass;
```

Configure the database environment variables.

**Windows Command Prompt:**

```cmd
set DB_USERNAME=root
set DB_PASSWORD=your_mysql_password
```

Replace `your_mysql_password` with your own MySQL password.

The backend reads database credentials from environment variables rather than storing passwords in the source code.

### 3. Run the Backend

Open a terminal:

```bash
cd Backend
mvn spring-boot:run
```

The backend runs at:

```text
http://localhost:8080
```

### 4. Run the Frontend

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Application Architecture

```text
User
  |
  v
React.js Frontend
  |
  v
Spring Boot REST APIs
  |
  v
MySQL Database
```

## Project Objectives

- Help students explore different career opportunities.
- Provide personalized career recommendations.
- Support career decision-making through assessments.
- Make career guidance accessible through a chatbot.
- Help users understand and compare career paths.

## Future Enhancements

- Integration with advanced AI-based recommendation models.
- Resume analysis and career suggestions.
- Personalized learning roadmaps.
- Job and internship recommendations.
- User authentication and profile management.

## Author

**Jaya Sree**

- GitHub: [444jayasree](https://github.com/444jayasree)
- LinkedIn: [Jaya Sree](https://www.linkedin.com/in/jaya-sree-41268a311/)

## License

This project is developed for educational and learning purposes.