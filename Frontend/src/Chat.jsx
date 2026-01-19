import "./Chat.css"
import { useContext, useState, useEffect, useRef } from "react"
import { MyContext } from "./MyContext.jsx"
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import TypewriterText from './TypewriterText.jsx'

function Chat() {
    const {newChat, previousChats, reply} = useContext(MyContext);
    const [typingMessages, setTypingMessages] = useState({});
    const previousChatsRef = useRef(previousChats);

    // Track which messages are still typing - only new assistant messages
    useEffect(() => {
        // When loading old chats (reply is null), mark all existing messages as completed
        if(reply === null && previousChats && previousChats.length > 0){
            const completedMessages = {};
            previousChats.forEach((_, index) => {
                completedMessages[index] = true;
            });
            setTypingMessages(completedMessages);
            previousChatsRef.current = previousChats;
            return;
        }

        // For new messages
        if (previousChats && previousChats.length > 0) {
            const lastIndex = previousChats.length - 1;
            const lastChat = previousChats[lastIndex];
            
            // If it's a new assistant message and we haven't seen it before
            if (lastChat.role === 'assistant' && 
                (!previousChatsRef.current || 
                 previousChatsRef.current.length < previousChats.length ||
                 previousChatsRef.current[lastIndex]?.content !== lastChat.content)) {
                
                // Mark all previous messages as completed, only new one as typing
                const newTypingMessages = {};
                previousChats.forEach((_, index) => {
                    newTypingMessages[index] = index === lastIndex ? false : true;
                });
                setTypingMessages(newTypingMessages);
            }
        }
        previousChatsRef.current = previousChats;
    }, [previousChats, reply]);

    const handleTypingComplete = (index) => {
        setTypingMessages(prev => ({ ...prev, [index]: true }));
    };

    return (
        <>
        {newChat && <h1>what do you want to learn today?</h1>}
        <div className="chats">
            {
                previousChats?.map((chat, ind) => (
                    <div className={chat.role === 'user' ? 'userDive' : 'gptDiv'} key={ind}>    
                        {chat.role === 'user' ? (
                            <p className="userMessage">{chat.content}</p>
                        ) : (
                            <div className="gptMessage">
                                {typingMessages[ind] === false ? (
                                    <div className="typing-text">
                                        <TypewriterText 
                                            text={chat.content} 
                                            speed={15}
                                            onComplete={() => handleTypingComplete(ind)}
                                        />
                                        <span className="typing-cursor">|</span>
                                    </div>
                                ) : (
                                    <ReactMarkdown
                                        components={{
                                            code({node, inline, className, children, ...props}) {
                                                const match = /language-(\w+)/.exec(className || '')
                                                return !inline && match ? (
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
                                                    <code className="inline-code" {...props}>
                                                        {children}
                                                    </code>
                                                )
                                            },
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