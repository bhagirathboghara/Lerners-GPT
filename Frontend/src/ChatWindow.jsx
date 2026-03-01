// Import React hooks and components
import { useContext, useState, useEffect, useRef } from "react"
import "./ChatWindow.css"
import Chat from "./Chat.jsx"
import { MyContext } from "./MyContext.jsx"
import { RingLoader } from "react-spinners"

// ChatWindow component - main chat interface with input and messages
function ChatWindow() {
    // Access global state from Context
    const { prompt, setPrompt, reply, setReply, sendMessage, currentThreadId, previousChats, setPreviousChats, setNewChat, selectedModel, setSelectedModel, isSidebarOpen, setIsSidebarOpen } = useContext(MyContext);
    
    // Local state for loading spinner
    const [loading, setLoading] = useState(false);
    // Local state for model dropdown visibility
    const [showModelDropdown, setShowModelDropdown] = useState(false);
    // Ref for detecting clicks outside model dropdown
    const modelSelectorRef = useRef(null);

    // Function: Send user message to backend and get AI response
    const getReply = async () => {
        // Validate prompt is not empty
        if (!prompt || prompt.trim() === '') {
            return;
        }

        setLoading(true); // Show loading spinner
        setNewChat(false); // Hide welcome screen
        
        // Configure API request
        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ threadId: currentThreadId, message: prompt, model: selectedModel })
        };

        try {
            // Send message to backend
            const response = await fetch('http://localhost:8080/api/chat', options);
            const data = await response.json();
            
            if (data.error) {
                console.error('Error from server:', data.error);
                alert('Failed to get response. Please try again.');
            } else {
                // Update reply to trigger typewriter effect
                setReply(data.reply);
            }
        } catch (error) {
            console.error('Error sending message:', error);
            alert('Failed to send message. Please check your connection.');
        }
        setLoading(false); // Hide loading spinner
    };

    // Available AI models for user selection
    const availableModels = [
        { id: 'gpt-4o', name: 'GPT-4o' },
        { id: 'gpt-4o-mini', name: 'GPT-4o Mini' },
        { id: 'gpt-4-turbo', name: 'GPT-4 Turbo' },
        { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo' }
    ];

    // Function: Change selected AI model
    const handleModelChange = (modelId) => {
        setSelectedModel(modelId);
        setShowModelDropdown(false); // Close dropdown after selection
    };

    // Effect: Add user and AI messages to chat history after reply received
    useEffect(() => {
        if(prompt && reply) {
            // Append both user message and AI response to chat history
            setPreviousChats(previousChats => (
                [...previousChats,
                     { role: 'user', content: prompt },
                     { role: 'assistant', content: reply }]));
        }

        // Clear input box after message sent
        setPrompt('');
    }, [reply]);

    // Effect: Close model dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (modelSelectorRef.current && !modelSelectorRef.current.contains(event.target)) {
                setShowModelDropdown(false);
            }
        };

        if (showModelDropdown) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showModelDropdown]);

    return (

        <div className="chat-window">
            {/* Top navbar with hamburger menu, model selector, and user icon */}
            <div className="navbar">
                {/* Hamburger menu button - only visible on mobile */}
                <button className="hamburger-menu" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                    <i className="fa-solid fa-bars"></i>
                </button>
                
                {/* AI Model selector dropdown */}
                <div className="model-selector" ref={modelSelectorRef}>
                    <span onClick={() => setShowModelDropdown(!showModelDropdown)} style={{ cursor: 'pointer' }}>
                        {availableModels.find(m => m.id === selectedModel)?.name || 'Select Model'} &nbsp;
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                    {/* Dropdown menu with model options */}
                    {showModelDropdown && (
                        <div className="model-dropdown">
                            {availableModels.map((model) => (
                                <div 
                                    key={model.id}
                                    className={`model-option ${selectedModel === model.id ? 'active' : ''}`}
                                    onClick={() => handleModelChange(model.id)}
                                >
                                    {model.name}
                                    {selectedModel === model.id && <i className="fa-solid fa-check"></i>}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                {/* User icon in top right */}
                <div className="userIconDiv">
                    <span className="userIcon"><i className="fa-solid fa-user"></i></span>
                </div>
            </div>



            {/* Chat messages display component */}
            <Chat />

            {/* Loading spinner shown during API call */}
            {loading && <RingLoader color="#fff" />}


            {/* Chat input section at bottom */}
            <div className="chatInput">
                <div className="inputBox">
                    {/* Text input for user messages */}
                    <input type="text" placeholder="Ask anything" value={prompt} onChange={(e) => setPrompt(e.target.value)} onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            getReply(); // Send message on Enter key
                        }
                    }}>
                    
                    </input>
                    {/* Send button */}
                    <div id="submit" onClick={getReply}>
                        <i className="fa-solid fa-paper-plane"></i>
                    </div>

                </div>

                {/* Disclaimer text */}
                <p className="Info">LernersGPT can make mistakes. Check important info. See Cookie Preferences.</p>
            </div>

        </div>
    );
}

export default ChatWindow;
