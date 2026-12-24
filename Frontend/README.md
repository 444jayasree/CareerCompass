# CareerCompass Frontend

React + Vite frontend for CareerCompass.

## Requirements
- Node.js 20 or newer
- CareerCompass Spring Boot backend running on `http://localhost:8080`

## Run on Windows
Open Command Prompt in this folder:

```cmd
npm install
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173).

If Vite selects another port, the backend CORS configuration already allows localhost ports 5173, 5174 and 5175.

## Production build
```cmd
npm run build
```

The API URL can be changed by creating `.env` from `.env.example`.
