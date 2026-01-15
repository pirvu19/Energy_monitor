import React, { useState, useEffect, useRef } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { getUserInfo } from '../utils/auth';

const AdminChatComponent = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeChats, setActiveChats] = useState({}); // userId -> messages[]
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [input, setInput] = useState('');
    const [stompClient, setStompClient] = useState(null);
    const messagesEndRef = useRef(null);

    const user = getUserInfo();

    useEffect(() => {
        console.log("AdminChatComponent User:", user);
        if (user?.role !== 'ROLE_ADMIN' && user?.role !== 'ADMIN') return;

        // Fetch all history to rebuild active chats
        const fetchHistory = async () => {
            try {
                const response = await fetch('http://localhost:8085/chat/all');
                if (response.ok) {
                    const allMessages = await response.json();
                    // Group by user
                    const grouped = {};
                    allMessages.forEach(msg => {
                        // Identify the conversation partner (User ID)
                        // If role is CLIENT, senderId is the User
                        // If role is ADMIN, recipientId is the User
                        // If role is SYSTEM, recipientId is the User (usually)

                        let userId;
                        if (msg.role === 'CLIENT') userId = msg.senderId;
                        else userId = msg.recipientId;

                        if (userId && userId !== 'Admin' && userId !== 'System') {
                            if (!grouped[userId]) grouped[userId] = [];
                            grouped[userId].push(msg);
                        }
                    });
                    setActiveChats(grouped);
                }
            } catch (error) {
                console.error("Failed to fetch admin chat history", error);
            }
        };
        fetchHistory();

        const socketFactory = () => new SockJS('http://localhost:8085/ws');
        const client = new Client({
            webSocketFactory: socketFactory,
            reconnectDelay: 5000,
            onConnect: () => {
                console.log('Admin Connected to WebSocket');
                client.subscribe('/topic/admin', (message) => {
                    const receivedMessage = JSON.parse(message.body);
                    handleIncomingMessage(receivedMessage);
                });
            },
        });

        client.activate();
        setStompClient(client);

        return () => {
            client.deactivate();
        };
    }, []);

    const handleIncomingMessage = (msg) => {
        // If it's a client message, the key is senderId. If it's an admin echo, the key is recipientId.
        const userId = msg.role === 'CLIENT' ? msg.senderId : msg.recipientId;

        setActiveChats(prev => {
            const existing = prev[userId] || [];
            return {
                ...prev,
                [userId]: [...existing, msg]
            };
        });
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [activeChats, selectedUserId]);

    const sendMessage = () => {
        if (input.trim() && stompClient && selectedUserId) {
            const message = {
                sender: 'Admin',
                content: input,
                timestamp: new Date().toISOString(),
                senderId: 'Admin',
                recipientId: selectedUserId,
                role: 'ADMIN'
            };
            stompClient.publish({
                destination: "/app/chat/admin",
                body: JSON.stringify(message)
            });
            // Echo is handled by backend subscription
            setInput('');
        }
    };

    if (user?.role !== 'ROLE_ADMIN' && user?.role !== 'ADMIN') return null;

    return (
        <div className="fixed bottom-4 left-4 z-50">
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-purple-600 hover:bg-purple-700 text-white rounded-full p-4 shadow-lg transition-all"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                    </svg>
                </button>
            )}

            {isOpen && (
                <div className="bg-white rounded-lg shadow-xl w-[600px] h-[500px] flex border border-gray-200 overflow-hidden">
                    {/* Sidebar: User List */}
                    <div className="w-1/3 bg-gray-100 border-r border-gray-200 flex flex-col">
                        <div className="p-3 bg-purple-600 text-white font-bold">Active Chats</div>
                        <div className="flex-1 overflow-y-auto">
                            {Object.keys(activeChats).map(userId => (
                                <div
                                    key={userId}
                                    onClick={() => setSelectedUserId(userId)}
                                    className={`p-3 cursor-pointer hover:bg-gray-200 ${selectedUserId === userId ? 'bg-white border-l-4 border-purple-600' : ''}`}
                                >
                                    <p className="font-medium">User {userId}</p>
                                    <p className="text-xs text-gray-500 truncate">
                                        {activeChats[userId][activeChats[userId].length - 1]?.content}
                                    </p>
                                </div>
                            ))}
                            {Object.keys(activeChats).length === 0 && (
                                <p className="p-4 text-sm text-gray-500 text-center">No active chats</p>
                            )}
                        </div>
                    </div>

                    {/* Main Chat Area */}
                    <div className="w-2/3 flex flex-col">
                        <div className="p-3 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                            <h3 className="font-semibold">{selectedUserId ? `Chat with User ${selectedUserId}` : 'Select a chat'}</h3>
                            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-gray-700">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-white">
                            {selectedUserId && activeChats[selectedUserId]?.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.role === 'ADMIN' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] p-2 rounded-lg ${msg.role === 'ADMIN'
                                        ? 'bg-purple-600 text-white rounded-br-none'
                                        : 'bg-gray-100 text-gray-800 rounded-bl-none'
                                        }`}>
                                        <p className="text-sm">{msg.content}</p>
                                        <p className="text-[10px] opacity-70 mt-1">{new Date(msg.timestamp).toLocaleTimeString()}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {selectedUserId && (
                            <div className="p-3 border-t border-gray-200">
                                <div className="flex space-x-2">
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                                        placeholder="Reply..."
                                        className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-purple-500"
                                    />
                                    <button
                                        onClick={sendMessage}
                                        className="bg-purple-600 text-white rounded-full p-2 hover:bg-purple-700 transition-colors"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminChatComponent;
