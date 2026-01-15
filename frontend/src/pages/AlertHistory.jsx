import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';

const AlertHistory = () => {
    const [alerts, setAlerts] = useState([]);

    useEffect(() => {
        const fetchAlerts = async () => {
            try {
                const response = await fetch('http://localhost:8085/notifications');
                if (response.ok) {
                    const data = await response.json();
                    setAlerts(data);
                }
            } catch (error) {
                console.error("Failed to fetch alerts", error);
            }
        };

        fetchAlerts();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            <div className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Alert History</h1>
                
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-100 text-gray-600 uppercase text-sm">
                            <tr>
                                <th className="px-6 py-4">Time</th>
                                <th className="px-6 py-4">Device ID</th>
                                <th className="px-6 py-4">Message</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {alerts.map((alert) => (
                                <tr key={alert.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {new Date(alert.timestamp).toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                        {alert.deviceId}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-red-600 font-medium">
                                        {alert.message}
                                    </td>
                                </tr>
                            ))}
                            {alerts.length === 0 && (
                                <tr>
                                    <td colSpan="3" className="px-6 py-8 text-center text-gray-500">
                                        No alerts recorded yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AlertHistory;
