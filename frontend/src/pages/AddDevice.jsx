import { useState } from "react";
import api from "../api/axios";

export default function AddDevice() {
    const [device, setDevice] = useState({
        name: "",
        maxConsumption: "",
        userId: "",
    });
    const [message, setMessage] = useState("");

    const handleChange = (e) =>
        setDevice({ ...device, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post("/api/device/create", {
                name: device.name,
                maxConsumption: Number(device.maxConsumption),
                userId: Number(device.userId),
            });
            setMessage("✅ Device adaugat cu succes!");
            setDevice({ name: "", maxConsumption: "", userId: "" });
        } catch (error) {
            console.error(error);
            setMessage("❌ Eroare la adaugarea device-ului!");
        }
    };

    return (

        <div className="w-full max-w-lg mx-auto mt-20 bg-white p-10 rounded-md shadow-xl border-2 border-gray-medium font-sans">
            <h2 className="text-3xl font-heading font-bold mb-8 text-center text-gray-black">
                Adauga un device
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-bold text-gray-dark mb-2">NUME DEVICE</label>
                    <input
                        name="name"
                        placeholder="Ex: Frigider"
                        value={device.name}
                        onChange={handleChange}
                        required
                        className="w-full border-2 border-gray-medium bg-gray-light p-4 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black"
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-dark mb-2">CONSUM MAXIM (W)</label>
                    <input
                        name="maxConsumption"
                        type="number"
                        placeholder="Ex: 200"
                        value={device.maxConsumption}
                        onChange={handleChange}
                        required
                        className="w-full border-2 border-gray-medium bg-gray-light p-4 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black"
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-dark mb-2">ID UTILIZATOR</label>
                    <input
                        name="userId"
                        type="number"
                        placeholder="Ex: 1"
                        value={device.userId}
                        onChange={handleChange}
                        required
                        className="w-full border-2 border-gray-medium bg-gray-light p-4 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-brand-primary text-white font-bold py-4 rounded-md hover:bg-brand-deep transition uppercase tracking-wide"
                >
                    Adauga Device
                </button>
            </form>
            {message && (
                <div
                    className={`mt-8 p-4 rounded-md text-center text-sm border-l-4 font-medium ${message.includes("✅")
                        ? "bg-green-50 text-green-700 border-green-500"
                        : "bg-red-50 text-red-700 border-red-500"
                        }`}
                >
                    {message}
                </div>
            )}
        </div>
    );
}
