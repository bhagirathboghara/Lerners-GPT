import "./Sidebar.css"
import { useContext, useEffect } from "react"
import { MyContext } from "./MyContext"
import { v1 as uuidv1 } from 'uuid' // For generating new thread IDs

// Sidebar component - displays chat history and new chat button
function Sidebar() {

    // Access global state from Context
    const { allThreads, setAllThreads, currentThreadId, setCurrentThreadId, setPreviousChats, setNewChat, setReply, setPrompt, isSidebarOpen, setIsSidebarOpen } = useContext(MyContext);

    // Function: Fetch all conversation threads from backend API
    const getThreads = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/threads');
            if (!response?.ok) {
                throw new Error('Failed to fetch threads');
            }
            const data = await response.json();
            if (!Array.isArray(data)) {
                setAllThreads([]);
                return;
            }
            // Extract only title and threadId for sidebar display
            const filterdData = data.map(thread => ({title: thread.title, threadId: thread.threadId}));
            setAllThreads(filterdData);
        } catch (error) {
            console.error('Error fetching threads:', error);
            setAllThreads([]); // Set empty array on error
        }
    }

    // Effect: Fetch threads when component mounts or currentThreadId changes
    useEffect(() => {
        getThreads();
    }, [currentThreadId]);

    // Function: Create new chat with fresh thread ID and reset state
    const handleNewChat = () => {
        const newThreadId = uuidv1(); // Generate unique ID
        setCurrentThreadId(newThreadId);
        setPreviousChats([]); // Clear messages
        setNewChat(true); // Show welcome screen
        setReply(null); // Reset AI reply
        setPrompt(''); // Clear input box
        // Close sidebar on mobile after creating new chat
        setIsSidebarOpen(false);
        getThreads(); // Refresh thread list
    }

    // Function: Load selected thread's messages from backend
    const handleThreadClick = async (threadId) => {
        try {
            const response = await fetch(`http://localhost:8080/api/threads/${threadId}`);
            if (!response.ok) {
                throw new Error('Failed to fetch thread messages');
            }
            const messages = await response.json();
            setCurrentThreadId(threadId); // Set as active thread
            setPreviousChats(messages); // Load all messages
            setNewChat(false); // Hide welcome screen
            setReply(null); // Prevent typing effect on old messages
            setPrompt(''); // Clear input
            // Close sidebar on mobile after selecting thread
            setIsSidebarOpen(false);
        } catch (error) {
            console.error('Error loading thread:', error);
        }
    }

    // Function: Delete thread from database
    const handleDeleteThread = async (e, threadId) => {
        e.stopPropagation(); // Prevent triggering thread click
        
        try {
            // Send DELETE request to backend
            const response = await fetch(`http://localhost:8080/api/threads/${threadId}`, {
                method: 'DELETE'
            });
            
            if (!response?.ok) {
                throw new Error('Failed to delete thread');
            }
            

            if (threadId === currentThreadId) {
                // If deleted thread is active, start new chat
                handleNewChat();
            } else {
                // Otherwise just refresh thread list
                getThreads();
            }
        } catch (error) {
            console.error('Error deleting thread:', error);
        }
    }

    return (
        <section className={`sidebar ${isSidebarOpen ? 'open' : ''}`}> 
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

        </section>
    )
}

export default Sidebar
