import './App.css'
import Sidebar from './Sidebar'
import ChatWindow from './ChatWindow'
import { MyContext } from './MyContext'
import { useState } from 'react'
import { v1 as uuidv1 } from 'uuid'

function App() {
  const [prompt, setPrompt] = useState('');
  const [reply, setReply] = useState('');
  const [currentThreadId, setCurrentThreadId] = useState(uuidv1());
  const [previousChats, setPreviousChats] = useState([]);// all chats
  const [newChat, setNewChat] = useState(true);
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
    sendMessage: async () => {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        body: JSON.stringify({ threadId: currentThreadId, message: prompt }),
      });
      const data = await response.json();
      setReply(data.reply);
    },
  };

  return (
    <div className="app">
      <MyContext.Provider value={providerValue}>
        <Sidebar></Sidebar>
        <ChatWindow></ChatWindow>
      </MyContext.Provider>
    </div>
  )
}


export default App
