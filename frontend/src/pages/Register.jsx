import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        roleName: "ROLE_USER", // valoare implicita
    });
    const [message, setMessage] = useState("");

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = { ...form };
            await api.post("/auth/register", payload);
            setMessage("✅ Cont creat cu succes! Te poti autentifica acum.");
        } catch (error) {
            setMessage("❌ Eroare la inregistrare!");
        }
    };

    return (
        <div className="min-h-screen flex font-sans">
            {/* Left Side - Brand Panel */}
            <div className="hidden md:flex md:w-1/2 bg-brand-strong items-center justify-center p-12 text-white">
                <div className="max-w-lg">
                    <h1 className="text-5xl font-heading font-bold mb-6">Alatura-te noua</h1>
                    <p className="text-xl text-brand-very-light leading-relaxed">
                        Creeaza-ti un cont si incepe sa monitorizezi eficient consumul de energie.
                    </p>
                </div>
            </div>

            {/* Right Side - Register Form */}
            <div className="w-full md:w-1/2 flex items-center justify-center bg-white p-8">
                <div className="w-full max-w-md">
                    <h2 className="text-3xl font-heading font-bold text-gray-black mb-2">
                        Creeaza cont
                    </h2>
                    <p className="text-gray-neutral mb-8">
                        Completeaza formularul pentru a te inregistra.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-bold text-gray-dark mb-2">NUME</label>
                            <input
                                name="name"
                                placeholder="Numele tau"
                                value={form.name}
                                onChange={handleChange}
                                className="w-full border-2 border-gray-medium bg-gray-light p-4 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black placeholder-gray-400"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-dark mb-2">EMAIL</label>
                            <input
                                name="email"
                                placeholder="exemplu@email.com"
                                value={form.email}
                                onChange={handleChange}
                                className="w-full border-2 border-gray-medium bg-gray-light p-4 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black placeholder-gray-400"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-dark mb-2">PAROLA</label>
                            <input
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                value={form.password}
                                onChange={handleChange}
                                className="w-full border-2 border-gray-medium bg-gray-light p-4 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black placeholder-gray-400"
                                required
                            />
                        </div>

                        {/* 🔽 Selector pentru rol */}
                        <div>
                            <label className="block text-sm font-bold text-gray-dark mb-2">ROL</label>
                            <div className="relative">
                                <select
                                    name="roleName"
                                    value={form.roleName}
                                    onChange={handleChange}
                                    className="w-full border-2 border-gray-medium bg-gray-light p-4 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black appearance-none"
                                >
                                    <option value="ROLE_USER">Utilizator</option>
                                    <option value="ROLE_ADMIN">Administrator</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-dark">
                                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-brand-primary text-white font-bold py-4 rounded-md hover:bg-brand-deep transition uppercase tracking-wide"
                        >
                            Creeaza cont
                        </button>
                    </form>

                    {message && (
                        <div
                            className={`mt-6 p-4 rounded-md text-center text-sm border-l-4 font-medium ${message.includes("✅")
                                ? "bg-green-50 text-green-700 border-green-500"
                                : "bg-red-50 text-red-700 border-red-500"
                                }`}
                        >
                            {message}
                        </div>
                    )}

                    <p className="text-center mt-8 text-gray-neutral">
                        Ai deja cont?{" "}
                        <Link to="/login" className="text-brand-primary font-bold hover:text-brand-deep hover:underline">
                            Autentifica-te
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
