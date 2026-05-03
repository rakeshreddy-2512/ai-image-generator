# AI Image Generator Platform

A production-style full-stack platform for prompt-based AI image generation. Built with **React + Tailwind CSS** on the frontend and **Node.js + Express** on the backend, including **JWT authentication**, protected routes, and a private user gallery.

## Features

- 🔐 User authentication (register/login) with JWT
- 🧠 Prompt-based image generation via AI image APIs (OpenAI compatible)
- 🖼️ Personal gallery for generated images
- 📱 Fully responsive, modern Tailwind UI
- ⚡ Fast Vite frontend + modular Express backend
- 🧩 Clean project structure ready for extension (DB, cloud storage, moderation, etc.)

## Tech Stack

### Frontend
- React 18
- React Router
- Tailwind CSS
- Axios
- Vite

### Backend
- Node.js
- Express
- OpenAI SDK (image generation)
- JWT + bcryptjs
- In-memory data store (replaceable with MongoDB/PostgreSQL)

## Project Structure

```bash
ai-image-generator/
├── client/                 # React + Tailwind app
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
├── server/                 # Express API
│   └── src/
│       ├── config/
│       ├── middleware/
│       ├── models/
│       └── routes/
├── .env.example
└── README.md
```

## Getting Started

### 1) Install dependencies

```bash
npm run install:all
```

### 2) Configure environment

```bash
cp .env.example .env
```

Set your API keys and secrets inside `.env`.

### 3) Run development servers

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API Endpoints

### Health
- `GET /api/health`

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Images (Protected)
- `POST /api/images/generate`
- `GET /api/images/gallery`

## Security Notes

- Use a strong `JWT_SECRET` in production.
- Add rate limiting and input validation middleware.
- Persist users/images to a real database.
- Store generated assets in cloud object storage (S3, R2, GCS).

## Production Recommendations

- Add refresh-token flow and email verification.
- Add prompt/content moderation.
- Use Redis queue workers for long-running generation jobs.
- Add monitoring (Sentry, OpenTelemetry) and structured logs.

## License

MIT
