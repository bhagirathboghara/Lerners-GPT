import "./Sidebar.css"
import { useContext, useEffect } from "react"
import { MyContext } from "./MyContext"
import { v1 as uuidv1 } from 'uuid'

function Sidebar() {

    const { allThreads, setAllThreads, currentThreadId, setCurrentThreadId, setPreviousChats, setNewChat, setReply, setPrompt } = useContext(MyContext);

    // Fetch all threads from the backend
    const getThreads = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/threads');
            if (!response.ok) {
                throw new Error('Failed to fetch threads');
            }
            const data = await response.json();
            const filterdData = data.map(thread => ({title: thread.title, threadId: thread.threadId}));
            setAllThreads(filterdData);
        } catch (error) {
            console.error('Error fetching threads:', error);
            setAllThreads([]); // Set empty array on error
        }
    }

    useEffect(() => {
        getThreads();
    }, [currentThreadId]);

    // Function to handle creating a new chat
    const handleNewChat = () => {
        const newThreadId = uuidv1();
        setCurrentThreadId(newThreadId);
        setPreviousChats([]);
        setNewChat(true);
        setReply(null); 
        setPrompt(''); 
        getThreads();
    }

    // Function to handle clicking on a thread to load its messages
    const handleThreadClick = async (threadId) => {
        try {
            const response = await fetch(`http://localhost:8080/api/threads/${threadId}`);
            if (!response.ok) {
                throw new Error('Failed to fetch thread messages');
            }
            const messages = await response.json();
            setCurrentThreadId(threadId);
            setPreviousChats(messages);
            setNewChat(false);
            setReply(null);
            setPrompt('');
        } catch (error) {
            console.error('Error loading thread:', error);
        }
    }

    // deleting a thread
    const handleDeleteThread = async (e, threadId) => {
        e.stopPropagation(); // Prevent triggering the thread click AI
        
        try {
            const response = await fetch(`http://localhost:8080/api/threads/${threadId}`, {
                method: 'DELETE'
            });
            
            if (!response.ok) {
                throw new Error('Failed to delete thread');
            }
            

            if (threadId === currentThreadId) {
                handleNewChat();
            } else {

                getThreads();
            }
        } catch (error) {
            console.error('Error deleting thread:', error);
        }
    }

    return (
        <section className="sidebar"> 
            {/* New Chat button */}
            <button className="new-chat-button" onClick={handleNewChat}>
                <img src= "src/assets/LOGO.svg" alt="logo" className="logo" />
                <span><i className="fa-solid fa-pen-to-square"></i></span>
            </button>

            {/* History */}

            <ul className="history">
                {allThreads && allThreads.length > 0 ? (
                    allThreads.map((thread) => {
                        return (
                            <li 
                                key={thread.threadId}
                                onClick={() => handleThreadClick(thread.threadId)}
                                className={thread.threadId === currentThreadId ? 'active' : ''}
                                style={{ cursor: 'pointer' }}
                            >
                                <span className="thread-title">{thread.title || 'Untitled Chat'}</span>
                                <span 
                                    className="delete-icon"
                                    onClick={(e) => handleDeleteThread(e, thread.threadId)}
                                    title="Delete thread"
                                >
                                    <i className="fa-solid fa-trash"></i>
                                </span>
                            </li>
                        )
                    })
                ) : (
                    <li style={{ color: '#666', fontStyle: 'italic', padding: '10px' }}>No chat history</li>
                )}
            </ul>

            {/* Sign */}
            <div className="sign">
                <p>Sign in to your account</p>
            </div>

        </section>
    )
}

export default Sidebar