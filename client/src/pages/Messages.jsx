import { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Send, User as UserIcon, MessageSquare } from 'lucide-react';

const Messages = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const [conversations, setConversations] = useState([]);
    const [activeChat, setActiveChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');

    const location = useLocation();
    const navigate = useNavigate();
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (!userInfo) {
            navigate('/login');
            return;
        }
        fetchConversations();
    }, [userInfo, navigate]);

    useEffect(() => {
        if (location.state?.userId) {
            const tempUser = { _id: location.state.userId, name: 'New Contact' };
            setActiveChat(tempUser);
            fetchMessages(location.state.userId);
        }
    }, [location.state]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const fetchConversations = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            const { data } = await axios.get('/api/messages/conversations/list', config);
            setConversations(data);
            if (data.length > 0 && !location.state?.userId && !activeChat) {
                setActiveChat(data[0]);
                fetchMessages(data[0]._id);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const fetchMessages = async (userId) => {
        try {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            const { data } = await axios.get(`/api/messages/${userId}`, config);
            setMessages(data);
        } catch (error) {
            console.error(error);
        }
    };

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !activeChat) return;

        try {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            const { data } = await axios.post('/api/messages', {
                receiverId: activeChat._id,
                content: newMessage
            }, config);

            setMessages([...messages, data]);
            setNewMessage('');

            if (!conversations.find(c => c._id === activeChat._id)) {
                fetchConversations();
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="h-[calc(100vh-140px)] flex flex-col md:flex-row bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden animate-in fade-in zoom-in-95 duration-300 relative z-0">

            {/* Sidebar - Conversations */}
            <div className={`w-full md:w-80 border-r border-gray-100 flex flex-col bg-gray-50 flex-shrink-0 ${activeChat ? 'hidden md:flex' : 'flex'}`}>
                <div className="p-5 border-b border-gray-200 bg-white">
                    <h2 className="text-xl font-bold text-gray-800">Messages</h2>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {conversations.length === 0 ? (
                        <div className="p-8 text-center text-sm text-gray-500 font-medium leading-relaxed">No active conversations. Search for lawyers to start messaging.</div>
                    ) : (
                        conversations.map(user => (
                            <div
                                key={user._id}
                                onClick={() => {
                                    setActiveChat(user);
                                    fetchMessages(user._id);
                                }}
                                className={`p-4 border-b border-gray-100 cursor-pointer transition-colors flex items-center ${activeChat?._id === user._id ? 'bg-blue-50/50 border-l-4 border-l-primary' : 'hover:bg-white border-l-4 border-l-transparent'}`}
                            >
                                <div className="w-12 h-12 rounded-full bg-blue-100 text-primary flex items-center justify-center mr-4 font-bold shrink-0 text-lg shadow-inner">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="truncate flex-1">
                                    <p className={`font-bold truncate ${activeChat?._id === user._id ? 'text-primary' : 'text-gray-800'}`}>{user.name}</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className={`flex-1 flex flex-col bg-white min-w-0 ${!activeChat ? 'hidden md:flex' : 'flex'}`}>
                {activeChat ? (
                    <>
                        <div className="p-4 border-b border-gray-100 flex items-center shadow-sm z-10 bg-white relative">
                            <button
                                className="md:hidden mr-4 text-gray-500 hover:text-primary"
                                onClick={() => setActiveChat(null)}
                            >
                                ← Back
                            </button>
                            <div className="w-10 h-10 rounded-full bg-blue-100 text-primary flex items-center justify-center mr-3 font-bold shadow-inner">
                                {activeChat.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                                <h3 className="font-bold text-gray-800 truncate">{activeChat.name}</h3>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-gray-50/30">
                            {messages.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                                    <MessageSquare size={48} className="mb-4 text-blue-100 opacity-50" />
                                    <p className="font-medium text-gray-500">Send a message to start the conversation</p>
                                </div>
                            ) : (
                                messages.map(msg => {
                                    const isMe = msg.senderId === userInfo._id;
                                    return (
                                        <div key={msg._id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                            <div className={`max-w-[85%] md:max-w-[75%] px-5 py-3 rounded-2xl shadow-sm ${isMe ? 'bg-primary text-white rounded-tr-sm' : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm'}`}>
                                                <p className="leading-relaxed whitespace-pre-wrap word-break-words">{msg.content}</p>
                                                <p className={`text-[10px] text-right mt-2 font-medium ${isMe ? 'text-blue-200' : 'text-gray-400'}`}>
                                                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        <div className="p-4 bg-white border-t border-gray-100">
                            <form onSubmit={sendMessage} className="flex gap-3">
                                <input
                                    type="text"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-6 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-primary transition font-medium"
                                    placeholder="Type a message..."
                                />
                                <button
                                    type="submit"
                                    disabled={!newMessage.trim()}
                                    className="bg-primary hover:bg-blue-700 text-white w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg active:scale-95 shrink-0"
                                >
                                    <Send size={20} className="ml-1" />
                                </button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400 bg-gray-50/50">
                        <UserIcon size={64} className="mb-6 text-gray-200" />
                        <h3 className="text-xl font-bold text-gray-400 mb-2">Your Messages</h3>
                        <p className="font-medium">Select a conversation to start chatting.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Messages;
