import "./Chat.css"
import { useContext, useState, useEffect, useRef } from "react"
import { MyContext } from "./MyContext.jsx"
import ReactMarkdown from 'react-markdown' // For rendering markdown in AI responses
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter' // For code block highlighting
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism' // VSCode dark theme
import TypewriterText from './TypewriterText.jsx' // Custom typewriter effect component

// Chat component - displays all messages in the conversation
function Chat() {
    // Access state from Context
    const {newChat, previousChats, reply} = useContext(MyContext);
    
    // State: Tracks which messages have completed typing animation
    // Object structure: { messageIndex: true/false } - true=completed, false=typing
    const [typingMessages, setTypingMessages] = useState({});
    
    // Ref: Keeps reference to previous chat state to detect new messages
    const previousChatsRef = useRef(previousChats);

    // Effect: Manage typewriter animation for messages
    // Controls which messages show typing effect and which display immediately
    useEffect(() => {
        // When loading old chats (reply is null), mark all messages as completed (no typing)
        if(reply === null && previousChats && previousChats.length > 0){
            const completedMessages = {};
            previousChats.forEach((_, index) => {
                completedMessages[index] = true; // All messages completed (no animation)
            });
            setTypingMessages(completedMessages);
            previousChatsRef.current = previousChats;
            return;
        }

        // For new messages: Only animate the latest AI response
        if (previousChats && previousChats.length > 0) {
            const lastIndex = previousChats.length - 1;
            const lastChat = previousChats[lastIndex];
            
            // Check if it's a new assistant message not seen before
            if (lastChat.role === 'assistant' && 
                (!previousChatsRef.current || 
                 previousChatsRef.current.length < previousChats.length ||
                 previousChatsRef.current[lastIndex]?.content !== lastChat.content)) {
                
                // Mark all previous messages as completed, only last one as typing
                const newTypingMessages = {};
                previousChats.forEach((_, index) => {
                    newTypingMessages[index] = index === lastIndex ? false : true;
                });
                setTypingMessages(newTypingMessages);
            }
        }
        // Update ref to current state
        previousChatsRef.current = previousChats;
    }, [previousChats, reply]);

    // Function: Called when typewriter animation completes for a message
    const handleTypingComplete = (index) => {
        setTypingMessages(prev => ({ ...prev, [index]: true }));
    };

    return (
        <>
        {/* Welcome message shown on new chat */}
        {newChat && <h1>what do you want to learn today?</h1>}
        
        {/* Container for all chat messages */}
        <div className="chats">
            {
                // Map through all messages and render each one
                previousChats?.map((chat, ind) => (
                    <div className={chat.role === 'user' ? 'userDive' : 'gptDiv'} key={ind}>    
                        {chat.role === 'user' ? (
                            // User message - simple text display
                            <p className="userMessage">{chat.content}</p>
                        ) : (
                            // AI message - with typewriter effect or markdown rendering
                            <div className="gptMessage">
                                {typingMessages[ind] === false ? (
                                    // Show typewriter animation for new messages
                                    <div className="typing-text">
                                        <TypewriterText 
                                            text={chat.content} 
                                            speed={15} // 15ms per character
                                            onComplete={() => handleTypingComplete(ind)}
                                        />
                                        <span className="typing-cursor">|</span>
                                    </div>
                                ) : (
                                    // Show completed messages with markdown formatting
                                    // ReactMarkdown parses markdown syntax and renders styled HTML
                                    <ReactMarkdown
                                        components={{
                                            // Custom code block rendering with syntax highlighting
                                            code({node, inline, className, children, ...props}) {
                                                const match = /language-(\w+)/.exec(className || '')
                                                return !inline && match ? (
                                                    // Multi-line code block with language-specific highlighting
                                                    <SyntaxHighlighter
                                                        style={vscDarkPlus}
                                                        language={match[1]}
                                                        PreTag="div"
                                                        className="code-block"
                                                        {...props}
                                                    >
                                                        {String(children).replace(/\n$/, '')}
                                                    </SyntaxHighlighter>
                                                ) : (
                                                    // Inline code with simple styling
                                                    <code className="inline-code" {...props}>
                                                        {children}
                                                    </code>
                                                )
                                            },
                                            // Custom styles for markdown elements
                                            p({children}) {
                                                return <p className="markdown-p">{children}</p>
                                            },
                                            h1({children}) {
                                                return <h1 className="markdown-h1">{children}</h1>
                                            },
                                            h2({children}) {
                                                return <h2 className="markdown-h2">{children}</h2>
                                            },
                                            h3({children}) {
                                                return <h3 className="markdown-h3">{children}</h3>
                                            },
                                            ul({children}) {
                                                return <ul className="markdown-ul">{children}</ul>
                                            },
                                            ol({children}) {
                                                return <ol className="markdown-ol">{children}</ol>
                                            },
                                            li({children}) {
                                                return <li className="markdown-li">{children}</li>
                                            },
                                            blockquote({children}) {
                                                return <blockquote className="markdown-blockquote">{children}</blockquote>
                                            },
                                            a({children, href}) {
                                                return <a href={href} className="markdown-link" target="_blank" rel="noopener noreferrer">{children}</a>
                                            }
                                        }}
                                    >
                                        {chat.content}
                                    </ReactMarkdown>
                                )}
                            </div>
                        )}
                    </div>
                ))
            }
        </div>
        </>
    )
}

export default Chat
