import { useEffect, useState } from "react";
import api from "../api/axios";
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

export default function EnergyHistory() {
    const [devices, setDevices] = useState([]);
    const [selectedDevice, setSelectedDevice] = useState("");
    const [selectedDay, setSelectedDay] = useState("");
    const [data, setData] = useState([]);

    // incarcam device-urile userului
    useEffect(() => {
        api.get("/user/api/user/devices/getAll")
            .then(res => setDevices(res.data))
            .catch(() => { });
    }, []);

    // incarcam consumul cand se schimba device sau data
    useEffect(() => {
        if (selectedDevice && selectedDay) {
            fetchData();
        }
    }, [selectedDevice, selectedDay]);

    const fetchData = async () => {
        try {
            const res = await api.get(
                `/api/consumption/daily?day=${selectedDay}&deviceId=${selectedDevice}`
            );
            setData(res.data);
        } catch (err) {
            console.error("Eroare la preluarea consumului:", err);
        }
    };

    return (

        <div className="w-full max-w-7xl mx-auto px-6 py-10 font-sans">

            <h2 className="text-4xl font-heading font-bold text-gray-black mb-10 border-b-2 border-gray-medium pb-4">
                Consum zilnic de energie
            </h2>

            {/* Selectii */}
            <div className="flex flex-wrap gap-8 mb-12 bg-white p-8 rounded-md border-2 border-gray-medium">

                {/* Select device */}
                <div className="flex flex-col gap-2 flex-1 min-w-[200px]">
                    <label className="text-sm font-bold text-gray-dark uppercase tracking-wide">Alege Device</label>
                    <div className="relative">
                        <select
                            className="w-full border-2 border-gray-medium bg-gray-light p-3 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black appearance-none"
                            value={selectedDevice}
                            onChange={(e) => setSelectedDevice(e.target.value)}
                        >
                            <option value="">-- Selecteaza --</option>
                            {devices.map((d) => (
                                <option key={d.id} value={d.id}>
                                    {d.name}
                                </option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-dark">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                        </div>
                    </div>
                </div>

                {/* Select day */}
                <div className="flex flex-col gap-2 flex-1 min-w-[200px]">
                    <label className="text-sm font-bold text-gray-dark uppercase tracking-wide">Alege Data</label>
                    <input
                        type="date"
                        className="w-full border-2 border-gray-medium bg-gray-light p-3 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black"
                        value={selectedDay}
                        onChange={(e) => setSelectedDay(e.target.value)}
                    />
                </div>
            </div>

            {/* Mesaj daca nu avem selectii */}
            {!selectedDevice || !selectedDay ? (
                <div className="text-center py-16 bg-gray-light rounded-md border-2 border-dashed border-gray-medium">
                    <p className="text-gray-neutral text-xl font-medium">
                        Selecteaza un device si o zi pentru a vedea consumul.
                    </p>
                </div>
            ) : data.length === 0 ? (
                <div className="text-center py-16 bg-gray-light rounded-md border-2 border-dashed border-gray-medium">
                    <p className="text-gray-neutral text-xl font-medium">
                        Nu exista consum inregistrat pentru aceasta zi.
                    </p>
                </div>
            ) : (
                <div className="w-full h-[500px] bg-white p-8 rounded-md border-2 border-gray-medium shadow-none flex justify-center items-center">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                            <XAxis dataKey="hour" stroke="#718096" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                            <YAxis stroke="#718096" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#fff', borderRadius: '4px', border: '2px solid #E2E8F0', boxShadow: 'none' }}
                            />
                            <Line type="monotone" dataKey="energy" stroke="#2B6CB0" strokeWidth={3} dot={{ r: 4, fill: '#2B6CB0', strokeWidth: 0 }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
}
