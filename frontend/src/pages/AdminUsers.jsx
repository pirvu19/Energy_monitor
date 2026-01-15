import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        roleName: "ROLE_USER",
    });
    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState("");

    // 🔹 incarcam lista utilizatorilor
    const loadUsers = async () => {
        try {
            const res = await api.get("/user/api/user/getAll");
            setUsers(res.data);
        } catch (err) {
            console.error("Eroare la incarcarea userilor:", err);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    // 🔹 actualizam valorile din formular
    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    // 🔹 creare / actualizare utilizator
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await api.put("/user/api/user/update", { ...form, id: editId });
                setMessage("✅ Utilizator actualizat cu succes!");
            } else {
                await api.post("/user/api/user/create", form);
                setMessage("✅ Utilizator creat cu succes!");
            }

            setForm({ name: "", email: "", password: "", roleName: "ROLE_USER" });
            setEditId(null);
            loadUsers();
        } catch (err) {
            console.error(err);
            setMessage("❌ Eroare la salvare utilizator!");
        }
    };

    // 🔹 stergere utilizator
    const handleDelete = async (id) => {
        if (!window.confirm("Esti sigur ca vrei sa stergi acest utilizator?")) return;
        try {
            await api.delete(`/user/api/user/${id}`);
            setMessage("🗑️ Utilizator sters!");
            loadUsers();
        } catch (err) {
            console.error(err);
            setMessage("❌ Eroare la stergere utilizator!");
        }
    };

    // 🔹 incarcare in formular pentru editare
    const handleEdit = (user) => {
        setEditId(user.id);
        setForm({
            name: user.name,
            email: user.email,
            password: "",
            roleName: user.roleName || "ROLE_USER",
        });
    };

    return (

        <div className="w-full max-w-7xl mx-auto px-6 py-10 font-sans">
            <h2 className="text-4xl font-heading font-bold text-gray-black mb-10 border-b-2 border-gray-medium pb-4">
                Administrare Utilizatori
            </h2>

            {/* Formular Adaugare / Editare */}
            <div className="bg-white p-8 rounded-md border-2 border-gray-medium mb-12">
                <h3 className="text-2xl font-heading font-bold text-gray-dark mb-6">
                    {editId ? "Editeaza Utilizator" : "Adauga Utilizator Nou"}
                </h3>
                <form onSubmit={handleSubmit} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-dark mb-2">NUME</label>
                        <input
                            name="name"
                            placeholder="Nume"
                            value={form.name}
                            onChange={handleChange}
                            className="w-full border-2 border-gray-medium bg-gray-light p-3 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-dark mb-2">EMAIL</label>
                        <input
                            name="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={handleChange}
                            className="w-full border-2 border-gray-medium bg-gray-light p-3 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-dark mb-2">PAROLA</label>
                        <input
                            name="password"
                            type="password"
                            placeholder={editId ? "Lasa gol pt a nu schimba" : "Parola"}
                            value={form.password}
                            onChange={handleChange}
                            className="w-full border-2 border-gray-medium bg-gray-light p-3 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black"
                            required={!editId}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-dark mb-2">ROL</label>
                        <div className="relative">
                            <select
                                name="roleName"
                                value={form.roleName}
                                onChange={handleChange}
                                className="w-full border-2 border-gray-medium bg-gray-light p-3 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black appearance-none"
                            >
                                <option value="ROLE_USER">Utilizator</option>
                                <option value="ROLE_ADMIN">Administrator</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-dark">
                                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-2 lg:col-span-4 flex gap-4">
                        <button
                            type="submit"
                            className="px-8 py-3 bg-brand-primary text-white font-bold rounded-md hover:bg-brand-deep transition uppercase tracking-wide text-sm"
                        >
                            {editId ? "Actualizeaza" : "Adauga Utilizator"}
                        </button>
                        {editId && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditId(null);
                                    setForm({ name: "", email: "", password: "", roleName: "ROLE_USER" });
                                }}
                                className="px-8 py-3 bg-gray-neutral text-white font-bold rounded-md hover:bg-gray-dark transition uppercase tracking-wide text-sm"
                            >
                                Anuleaza
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* 🔸 Mesaj de status */}
            {message && (
                <div
                    className={`mb-6 p-3 rounded-lg text-center text-sm border ${message.includes("✅")
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-red-50 text-red-700 border-red-200"
                        }`}
                >
                    {message}
                </div>
            )}

            {/* Tabel Utilizatori */}
            <div className="bg-white rounded-md border-2 border-gray-medium overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-light border-b-2 border-gray-medium text-gray-dark text-sm uppercase tracking-wider">
                            <th className="p-4 font-bold">ID</th>
                            <th className="p-4 font-bold">Nume</th>
                            <th className="p-4 font-bold">Email</th>
                            <th className="p-4 font-bold">Rol</th>
                            <th className="p-4 font-bold text-right">Actiuni</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-medium">
                        {users.map((u) => (
                            <tr key={u.id} className="hover:bg-gray-soft transition">
                                <td className="p-4 font-medium text-gray-black">{u.id}</td>
                                <td className="p-4 font-medium text-gray-black">{u.name}</td>
                                <td className="p-4 text-gray-neutral">{u.email}</td>
                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${u.roleName === "ROLE_ADMIN" ? "bg-brand-deep text-white" : "bg-brand-very-light text-brand-strong"}`}>
                                        {u.roleName?.replace("ROLE_", "")}
                                    </span>
                                </td>
                                <td className="p-4 text-right space-x-3">
                                    <button
                                        onClick={() => handleEdit(u)}
                                        className="text-sm font-bold text-brand-primary hover:text-brand-deep hover:underline uppercase tracking-wide"
                                    >
                                        Editeaza
                                    </button>
                                    <button
                                        onClick={() => handleDelete(u.id)}
                                        className="text-sm font-bold text-red-500 hover:text-red-700 hover:underline uppercase tracking-wide"
                                    >
                                        Sterge
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {users.length === 0 && (
                    <div className="p-8 text-center text-gray-neutral font-medium">
                        Nu exista utilizatori inregistrati.
                    </div>
                )}
            </div>
        </div>
    );
}
