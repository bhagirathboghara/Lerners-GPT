import { useContext, useState, useEffect, useRef } from "react"
import "./ChatWindow.css"
import Chat from "./Chat.jsx"
import { MyContext } from "./MyContext.jsx"
import { RingLoader } from "react-spinners"


function ChatWindow() {
    const { prompt, setPrompt, reply, setReply, sendMessage, currentThreadId, previousChats, setPreviousChats, setNewChat, selectedModel, setSelectedModel } = useContext(MyContext);
    const [loading, setLoading] = useState(false);
    const [showModelDropdown, setShowModelDropdown] = useState(false);
    const modelSelectorRef = useRef(null);

    const getReply = async () => {
        // Validate prompt is not empty
        if (!prompt || prompt.trim() === '') {
            return;
        }

        setLoading(true);
        setNewChat(false);
        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ threadId: currentThreadId, message: prompt, model: selectedModel })
        };

        try {
            const response = await fetch('http://localhost:8080/api/chat', options);
            const data = await response.json();
            
            if (data.error) {
                console.error('Error from server:', data.error);
                alert('Failed to get response. Please try again.');
            } else {
                setReply(data.reply);
            }
        } catch (error) {
            console.error('Error sending message:', error);
            alert('Failed to send message. Please check your connection.');
        }
        setLoading(false);
    };

    const availableModels = [
        { id: 'gpt-4o', name: 'GPT-4o' },
        { id: 'gpt-4o-mini', name: 'GPT-4o Mini' },
        { id: 'gpt-4-turbo', name: 'GPT-4 Turbo' },
        { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo' }
    ];

    const handleModelChange = (modelId) => {
        setSelectedModel(modelId);
        setShowModelDropdown(false);
    };

    useEffect(() => {
        if(prompt && reply) {
            setPreviousChats(previousChats => (
                [...previousChats,
                     { role: 'user', content: prompt },
                     { role: 'assistant', content: reply }]));
        }

        setPrompt('');
    }, [reply]);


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
            <div className="navbar">
                <div className="model-selector" ref={modelSelectorRef}>
                    <span onClick={() => setShowModelDropdown(!showModelDropdown)} style={{ cursor: 'pointer' }}>
                        {availableModels.find(m => m.id === selectedModel)?.name || 'Select Model'} &nbsp;
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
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
                <div className="userIconDiv">
                    <span className="userIcon"><i className="fa-solid fa-user"></i></span>
                </div>
            </div>



            <Chat />

            {loading && <RingLoader color="#fff" />}


            <div className="chatInput">
                <div className="inputBox">
                    <input type="text" placeholder="Ask anything" value={prompt} onChange={(e) => setPrompt(e.target.value)} onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            getReply();
                        }
                    }}>
                    
                    </input>
                    <div id="submit" onClick={getReply}>
                        <i className="fa-solid fa-paper-plane"></i>
                    </div>

                </div>

                <p className="Info">LernersGPT can make mistakes. Check important info. See Cookie Preferences.</p>
            </div>

        </div>
    );
}

export default ChatWindow;