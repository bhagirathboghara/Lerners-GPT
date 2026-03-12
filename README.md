# LernersGPT

Chat app with OpenAI models. React + Vite frontend, Node + Express backend, MongoDB for thread storage.

## What you need

Node.js (v16+), MongoDB, and an OpenAI API key. Vite is included in the Frontend – no separate install.

## Setup (do this in order)

1. **Clone or unzip the project**
2. **Install backend dependencies** (required before `npm start`):

```bash
cd Backend
npm install
```

3. **Install frontend dependencies** (required before `npm run dev`):

```bash
cd Frontend
npm install
```

In Backend, copy `.env.example` to `.env` and set:

- `MONGODB_URI` – your MongoDB connection string
- `OPENAI_API_KEY` – your OpenAI API key

## Run

Terminal 1 (backend):

```bash
cd Backend
npm start
```

Terminal 2 (frontend):

```bash
cd Frontend
npm run dev
```

Backend: http://localhost:8080  
Frontend: http://localhost:5173

## Common issues

- **`vite: command not found`**  
  - Make sure you are inside the `Frontend` folder and have installed dependencies:  
  ```bash
  cd Frontend
  npm install
  npm run dev
  ```

- **`The 'uri' parameter to 'openUri()' must be a string, got "undefined"`**  
  - The backend `.env` file is missing or `MONGODB_URI` is not set.  
  - Fix:  
  ```bash
  cd Backend
  cp .env.example .env
  ```
  - Then open `.env`, fill `MONGODB_URI` and `OPENAI_API_KEY`, and run:
  ```bash
  npm start
  ```

## API

- `GET /api/threads` – list threads
- `GET /api/threads/:threadId` – get thread messages
- `POST /api/chat` – body: `{ threadId, message, model }`
- `DELETE /api/threads/:threadId` – delete thread

---

Course project (DLBCSPJWD01, IU). Author: Bhagirath Boghara.
