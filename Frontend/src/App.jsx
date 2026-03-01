// Import styles and components
import './App.css'
import Sidebar from './Sidebar'
import ChatWindow from './ChatWindow'
import { MyContext } from './MyContext'
import { useState } from 'react'
import { v1 as uuidv1 } from 'uuid' // For generating unique thread IDs

// Main App component - manages global state and renders main layout
function App() {
  // State: Current user input text
  const [prompt, setPrompt] = useState('');
  // State: AI's latest response (triggers typewriter effect)
  const [reply, setReply] = useState('');
  // State: Current conversation thread ID (UUID)
  const [currentThreadId, setCurrentThreadId] = useState(uuidv1());
  // State: All messages in current conversation
  const [previousChats, setPreviousChats] = useState([]);// all chats
  // State: Flag for showing welcome screen vs chat messages
  const [newChat, setNewChat] = useState(true);
  // State: List of all conversation threads for sidebar
  const [allThreads, setAllThreads] = useState([]);
  // State: Currently selected AI model (default: gpt-4o-mini)
  const [selectedModel, setSelectedModel] = useState('gpt-4o-mini'); // Default model
  // State: Mobile sidebar visibility toggle
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile sidebar toggle

  // Context value - all state and functions shared across components
  const providerValue = {
    prompt,
    setPrompt,
    reply,
    setReply,
    currentThreadId,
    setCurrentThreadId,
    previousChats,
    setPreviousChats,
    newChat,
    setNewChat,
    allThreads,
    setAllThreads,
    selectedModel,
    setSelectedModel,
    isSidebarOpen,
    setIsSidebarOpen,
    // Function: Send message to backend and receive AI response
    sendMessage: async () => {
      const response = await fetch('http://localhost:8080/api/chat', {
        method: 'POST',
        body: JSON.stringify({ threadId: currentThreadId, message: prompt, model: selectedModel }),
      });
      const data = await response.json();
      setReply(data.reply);
    },
  };

  return (
    <div className="app">
      {/* Wrap entire app with Context Provider to share state */}
      <MyContext.Provider value={providerValue}>
        {/* Dark backdrop for mobile sidebar overlay */}
        <div 
          className={`sidebar-backdrop ${isSidebarOpen ? 'open' : ''}`}
          onClick={() => setIsSidebarOpen(false)}
        ></div>
        {/* Left sidebar with chat history */}
        <Sidebar></Sidebar>
        {/* Main chat window */}
        <ChatWindow></ChatWindow>
      </MyContext.Provider>
    </div>
  )
}


export default App
