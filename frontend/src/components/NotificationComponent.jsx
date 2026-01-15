import React, { useState, useEffect } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const NotificationComponent = () => {
    const [notifications, setNotifications] = useState([]);

    // Helper to add notification (avoids dependency cycle in useEffect)
    const addNotification = (notification) => {
        const id = Date.now();
        setNotifications(prev => [...prev, { ...notification, id }]);

        // Auto remove after 5 seconds
        setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id));
        }, 5000);
    };

    useEffect(() => {
        const socketFactory = () => new SockJS('http://localhost:8085/ws');

        const client = new Client({
            webSocketFactory: socketFactory,
            reconnectDelay: 5000,
            onConnect: () => {
                console.log('Connected to Notification WebSocket');
                client.subscribe('/topic/notifications', (message) => {
                    const notification = JSON.parse(message.body);
                    addNotification(notification);
                });
            },
        });

        client.activate();

        return () => {
            client.deactivate();
        };
    }, []);

    const removeNotification = (id) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    return (
        <div className="fixed top-4 right-4 z-50 space-y-2 w-80">
            {notifications.map(notification => (
                <div
                    key={notification.id}
                    className="bg-red-50 border-l-4 border-red-500 p-4 rounded shadow-lg flex justify-between items-start animate-slide-in"
                >
                    <div className="flex-1">
                        <div className="flex items-center">
                            <svg className="h-5 w-5 text-red-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                            <h3 className="text-red-800 font-medium">Alert</h3>
                        </div>
                        <p className="text-red-700 text-sm mt-1">{notification.message}</p>
                        <p className="text-red-500 text-xs mt-1">{new Date(notification.timestamp).toLocaleTimeString()}</p>
                    </div>
                    <button
                        onClick={() => removeNotification(notification.id)}
                        className="text-red-400 hover:text-red-600"
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            ))}
        </div>
    );
};

export default NotificationComponent;
