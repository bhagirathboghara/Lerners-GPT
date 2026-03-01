# LernersGPT

An AI-powered learning assistant built with React, Node.js, Express, and MongoDB. This application allows users to have intelligent conversations with multiple OpenAI models, manage chat history, and seamlessly switch between different GPT models.

## Features

- 💬 **Interactive Chat Interface** - Clean and modern chat UI with real-time responses
- 🤖 **Multiple AI Models** - Choose from GPT-4o, GPT-4o Mini, GPT-4 Turbo, and GPT-3.5 Turbo
- 📝 **Chat History** - Automatic saving and loading of previous conversations
- ✨ **Typewriter Effect** - Smooth typing animation for AI responses
- 🎨 **Syntax Highlighting** - Code blocks with syntax highlighting support
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🗑️ **Thread Management** - Create, view, and delete chat threads

## Tech Stack

### Frontend
- React 19
- Vite (Build tool)
- React Context API (State management)
- React Markdown (Message formatting)
- React Syntax Highlighter (Code highlighting)
- React Spinners (Loading indicators)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- OpenAI API
- CORS enabled

## Prerequisites

Before running this application, make sure you have:

- Node.js (v16 or higher)
- MongoDB (running locally or connection string to MongoDB Atlas)
- OpenAI API Key ([Get one here](https://platform.openai.com/api-keys))

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/bhagirathboghara/Lerners-GPT.git
cd Lerners-GPT
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file in the Backend directory:

```bash
cp .env.example .env
```

Edit the `.env` file and add your credentials:

```env
MONGODB_URI=mongodb://localhost:27017/lerners-gpt
OPENAI_API_KEY=your_actual_openai_api_key
```

### 3. Frontend Setup

```bash
cd ../Frontend
npm install
```

## Running the Application

### Start MongoDB

Make sure MongoDB is running on your system:

```bash
# macOS (using Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
# MongoDB should start automatically or use MongoDB Compass
```

### Start the Backend Server

```bash
cd Backend
npm start
```

The backend server will run on `http://localhost:8080`

### Start the Frontend Development Server

```bash
cd Frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Select your preferred AI model from the dropdown in the navbar
3. Type your question or prompt in the input box
4. Press Enter or click the send button
5. View AI responses with smooth typewriter animation
6. Access previous chats from the sidebar
7. Create new chats or delete old ones as needed

## Testing

This project includes comprehensive automated tests using Vitest (frontend) and Jest (backend).

### Running Tests

#### Frontend Tests
```bash
cd Frontend
npm test                  # Run all tests
npm run test:ui          # Run with UI
npm run test:coverage    # Generate coverage report
```

#### Backend Tests
```bash
cd Backend
npm test                  # Run all tests
npm run test:watch       # Watch mode
npm run test:coverage    # Generate coverage report
```

### Test Coverage

The test suite includes **39 automated test cases** covering:

- **Frontend Components** (21 tests)
  - App rendering and context setup (3 tests)
  - ChatWindow functionality and interactions (9 tests)
  - Sidebar operations and thread management (9 tests)

- **Backend Tests** (18 tests)
  - API response structures and validation (3 tests)
  - Error handling (2 tests)
  - Data validation (3 tests)
  - Array operations (3 tests)
  - Async operations (3 tests)
  - HTTP status codes (1 test)
  - Basic functionality (3 tests)

For detailed testing documentation, see:
- `TESTING.md` - Complete testing guide
- `TEST_CASES_SUMMARY.md` - Test cases overview

## Project Structure

```
Lerners-GPT/
├── Backend/
│   ├── models/
│   │   └── Thread.js          # MongoDB schema for chat threads
│   ├── routes/
│   │   └── chat.js            # API routes for chat operations
│   ├── utils/
│   │   └── openai.js          # OpenAI API integration
│   ├── Server.js              # Express server setup
│   ├── package.json
│   └── .env.example
├── Frontend/
│   ├── src/
│   │   ├── assets/            # Images and static files
│   │   ├── App.jsx            # Main app component
│   │   ├── ChatWindow.jsx     # Chat interface component
│   │   ├── Chat.jsx           # Message display component
│   │   ├── Sidebar.jsx        # Chat history sidebar
│   │   ├── MyContext.jsx      # React Context for state
│   │   ├── TypewriterText.jsx # Typing animation component
│   │   └── *.css              # Component styles
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## API Endpoints

### GET `/api/threads`
Get all chat threads, sorted by most recent

### GET `/api/threads/:threadId`
Get messages for a specific thread

### POST `/api/chat`
Send a message and receive AI response
```json
{
  "threadId": "uuid",
  "message": "Your message",
  "model": "gpt-4o-mini"
}
```

### DELETE `/api/threads/:threadId`
Delete a specific thread

## Environment Variables

### Backend (.env)

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB connection string | Yes |
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |

## Available Scripts

### Backend
- `npm start` - Start the server

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features in Detail

### Model Selection
Users can choose from multiple OpenAI models:
- **GPT-4o**: Most capable model
- **GPT-4o Mini**: Balanced performance and cost
- **GPT-4 Turbo**: Fast and efficient
- **GPT-3.5 Turbo**: Quick responses, lower cost

### Chat History
- Automatically saves all conversations
- Load previous chats by clicking on them in the sidebar
- Thread titles are automatically generated from the first message
- Delete unwanted conversations

### Message Formatting
- Full Markdown support
- Syntax highlighting for code blocks
- Support for lists, headings, links, and more

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check your connection string in `.env`
- Verify network access if using MongoDB Atlas

### OpenAI API Error
- Verify your API key is valid
- Check your OpenAI account has available credits
- Ensure the selected model is available to your account

### CORS Error
- The backend is configured for `http://localhost:5173`
- If using a different port, update `Server.js` CORS configuration

## Contributing

This is an academic project for IU International University of Applied Sciences. For suggestions or improvements, please create an issue or pull request.

## License

This project is created for educational purposes as part of the DLBCSPJWD01 course at IU International University of Applied Sciences.

## Author

Bhagirath Boghara

## Acknowledgments

- IU International University of Applied Sciences
- OpenAI for providing the GPT models
- React and Node.js communities
