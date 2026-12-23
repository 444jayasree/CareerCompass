# CareerCompass – AI Career Guidance Chatbot

CareerCompass is a career guidance web application that helps students and job seekers explore suitable career paths based on their education, interests, and skills.

## Features

- **Career Explorer:** Explore different career options, descriptions, required skills, and learning roadmaps.
- **Career Matcher:** Get personalized career recommendations based on education, interests, and selected skills.
- **Career Guidance Chatbot:** Ask career-related questions and receive guidance.
- **Responsive Design:** Access the application on desktop, tablet, and mobile devices.
- **Database Integration:** Retrieve career information from MySQL.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Maven

### Database
- MySQL

## Project Structure

```text
CareerCompass/
├── Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
│
└── Backend/
    ├── src/
    ├── pom.xml
    └── src/main/resources/
```

*Note: Adjust the folder names if your actual frontend folder has a different name.*

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Frontend Setup

Navigate to your frontend folder:

```bash
cd Frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

### 3. Backend Setup

Navigate to the Backend folder:

```bash
cd Backend
```

Configure your MySQL database credentials in:

`src/main/resources/application.properties`

Run the backend:

```bash
mvn spring-boot:run
```

Backend runs at:

`http://localhost:8080`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/careers` | Retrieve career information |
| POST | `/api/career-matcher/recommendations` | Generate career recommendations |
| POST | `/api/chat` | Send chatbot messages |

## Future Enhancements

- Integration with a generative AI model.
- Resume-based career recommendations.
- Job and internship suggestions.
- Personalized learning plans.
- User authentication and profile management.

## Project Status

Frontend: Completed

Backend: Implemented

Database: Connected

Career Matcher: Working

Career Guidance Chatbot: Working

## Author

**K S Jaya Sree**

B.Tech – Computer Science and Engineering (AI & ML)
