import { useContext, useState, useEffect } from "react"
import "./ChatWindow.css"
import Chat from "./Chat.jsx"
import { MyContext } from "./MyContext.jsx"
import { RingLoader } from "react-spinners"


function ChatWindow() {
    const { prompt, setPrompt, reply, setReply, sendMessage, currentThreadId, previousChats, setPreviousChats } = useContext(MyContext);
    const [loading, setLoading] = useState(false);

    const getReply = async () => {
        setLoading(true);
        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ threadId: currentThreadId, message: prompt })
        };

        try {
            const response = await fetch('http://localhost:8080/api/chat', options);
            const data = await response.json();
            setReply(data.reply);
        } catch (error) {
            console.log(error);
        }
        setLoading(false);
    };

    //append the new chat to the previous chats
    const appendChat = (role, content) => {
        setPreviousChats(previousChats => (
            [...previousChats,
                 { role: role, content: content }]));
    }

    useEffect(() => {
        if(prompt && reply) {
            setPreviousChats(previousChats => (
                [...previousChats,
                     { role: 'user', content: prompt },
                     { role: 'assistant', content: reply }]));
        }

        setPrompt('');
    }, [reply]);

    return (

        <div className="chat-window">
            <div className="navbar">
                <span>LernersGPT &nbsp;<i className="fa-solid fa-chevron-down"></i></span>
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