# LernersGPT

Chat app with OpenAI models. React + Vite frontend, Node + Express backend, MongoDB for thread storage.

## What you need

Node.js (v16+), MongoDB, and an OpenAI API key. Vite is included in the Frontend – no separate install.

## Setup

Clone, then in **Backend** and **Frontend** run `npm install`.

In Backend, copy `.env.example` to `.env` and set:

- `MONGODB_URI` – your MongoDB connection string
- `OPENAI_API_KEY` – your OpenAI API key

## Run

Terminal 1:

```bash
cd Backend && npm start
```

Terminal 2:

```bash
cd Frontend && npm run dev
```

Backend: http://localhost:8080  
Frontend: http://localhost:5173

## API

- `GET /api/threads` – list threads
- `GET /api/threads/:threadId` – get thread messages
- `POST /api/chat` – body: `{ threadId, message, model }`
- `DELETE /api/threads/:threadId` – delete thread

---

Course project (DLBCSPJWD01, IU). Author: Bhagirath Boghara.
