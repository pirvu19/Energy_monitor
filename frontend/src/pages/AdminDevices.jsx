import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AdminDevices() {
    const [devices, setDevices] = useState([]);
    const [editId, setEditId] = useState(null);
    const [form, setForm] = useState({ name: "", maxConsumption: "", userId: "" });

    const loadDevices = async () => {
        try {
            const res = await api.get("/user/api/user/devices/getAll");
            setDevices(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        loadDevices();
    }, []);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await api.put(`/api/device/update/${editId}`, {
                    name: form.name,
                    maxConsumption: Number(form.maxConsumption),
                    userId: Number(form.userId),
                });
            } else {
                await api.post("/api/device/create", {
                    name: form.name,
                    maxConsumption: Number(form.maxConsumption),
                    userId: Number(form.userId),
                });
            }
            setForm({ name: "", maxConsumption: "", userId: "" });
            setEditId(null);
            loadDevices();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Stergi acest device?")) return;
        try {
            await api.delete(`/api/device/delete/${id}`);
            loadDevices();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (device) => {
        setEditId(device.id);
        setForm({
            name: device.name,
            maxConsumption: device.maxConsumption,
            userId: device.userId,
        });
    };

    return (
        <div className="w-full max-w-7xl mx-auto px-6 py-10 font-sans">
            <h2 className="text-4xl font-heading font-bold text-gray-black mb-10 border-b-2 border-gray-medium pb-4">
                Administrare Device-uri
            </h2>

            {/* Formular Adaugare / Editare */}
            <div className="bg-white p-8 rounded-md border-2 border-gray-medium mb-12">
                <h3 className="text-2xl font-heading font-bold text-gray-dark mb-6">
                    {editId ? "Editeaza Device" : "Adauga Device Nou"}
                </h3>
                <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-dark mb-2">NUME DEVICE</label>
                        <input
                            name="name"
                            placeholder="Ex: Senzor Hol"
                            value={form.name}
                            onChange={handleChange}
                            className="w-full border-2 border-gray-medium bg-gray-light p-3 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-dark mb-2">CONSUM MAX (W)</label>
                        <input
                            name="maxConsumption"
                            type="number"
                            placeholder="Ex: 150"
                            value={form.maxConsumption}
                            onChange={handleChange}
                            className="w-full border-2 border-gray-medium bg-gray-light p-3 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-dark mb-2">ID USER</label>
                        <input
                            name="userId"
                            type="number"
                            placeholder="Ex: 1"
                            value={form.userId}
                            onChange={handleChange}
                            className="w-full border-2 border-gray-medium bg-gray-light p-3 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black"
                            required
                        />
                    </div>
                    <div className="md:col-span-3 flex gap-4">
                        <button
                            type="submit"
                            className="px-8 py-3 bg-brand-primary text-white font-bold rounded-md hover:bg-brand-deep transition uppercase tracking-wide text-sm"
                        >
                            {editId ? "Actualizeaza" : "Adauga Device"}
                        </button>
                        {editId && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditId(null);
                                    setForm({ name: "", maxConsumption: "", userId: "" });
                                }}
                                className="px-8 py-3 bg-gray-neutral text-white font-bold rounded-md hover:bg-gray-dark transition uppercase tracking-wide text-sm"
                            >
                                Anuleaza
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Tabel Device-uri */}
            <div className="bg-white rounded-md border-2 border-gray-medium overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-light border-b-2 border-gray-medium text-gray-dark text-sm uppercase tracking-wider">
                            <th className="p-4 font-bold">ID</th>
                            <th className="p-4 font-bold">Nume</th>
                            <th className="p-4 font-bold">Consum Max</th>
                            <th className="p-4 font-bold">User ID</th>
                            <th className="p-4 font-bold text-right">Actiuni</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-medium">
                        {devices.map((d) => (
                            <tr key={d.id} className="hover:bg-gray-soft transition">
                                <td className="p-4 font-medium text-gray-black">{d.id}</td>
                                <td className="p-4 font-medium text-gray-black">{d.name}</td>
                                <td className="p-4 font-bold text-brand-strong">{d.maxConsumption} W</td>
                                <td className="p-4 text-gray-neutral">{d.userId}</td>
                                <td className="p-4 text-right space-x-3">
                                    <button
                                        onClick={() => handleEdit(d)}
                                        className="text-sm font-bold text-brand-primary hover:text-brand-deep hover:underline uppercase tracking-wide"
                                    >
                                        Editeaza
                                    </button>
                                    <button
                                        onClick={() => handleDelete(d.id)}
                                        className="text-sm font-bold text-red-500 hover:text-red-700 hover:underline uppercase tracking-wide"
                                    >
                                        Sterge
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {devices.length === 0 && (
                    <div className="p-8 text-center text-gray-neutral font-medium">
                        Nu exista device-uri inregistrate.
                    </div>
                )}
            </div>
        </div>
    );
}
