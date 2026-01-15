import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { getUserInfo } from "../utils/auth";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post("/auth/login", { email, password });
            localStorage.setItem("token", response.data.token);
            const user = getUserInfo();

            if (user?.role === "ROLE_ADMIN") navigate("/admin");
            else if (user?.role === "ROLE_USER") navigate("/devices");
            else setError("Rol necunoscut!");
        } catch (err) {
            setError("Email sau parola invalide!");
        }
    };

    return (
        <div className="min-h-screen flex font-sans">
            {/* Left Side - Brand Panel */}
            <div className="hidden md:flex md:w-1/2 bg-brand-primary items-center justify-center p-12 text-white">
                <div className="max-w-lg">
                    <h1 className="text-5xl font-heading font-bold mb-6">Energy Monitor</h1>
                    <p className="text-xl text-brand-very-light leading-relaxed">
                        Monitorizeaza consumul de energie in timp real si optimizeaza costurile locuintei tale.
                    </p>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full md:w-1/2 flex items-center justify-center bg-white p-8">
                <div className="w-full max-w-md">
                    <h2 className="text-3xl font-heading font-bold text-gray-black mb-2">
                        Bine ai revenit!
                    </h2>
                    <p className="text-gray-neutral mb-10">
                        Introdu datele pentru a te autentifica.
                    </p>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-dark mb-2">EMAIL</label>
                            <input
                                type="email"
                                placeholder="exemplu@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border-2 border-gray-medium bg-gray-light p-4 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black placeholder-gray-400"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-dark mb-2">PAROLA</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border-2 border-gray-medium bg-gray-light p-4 rounded-md focus:border-brand-primary focus:ring-0 outline-none transition font-medium text-gray-black placeholder-gray-400"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-brand-primary text-white font-bold py-4 rounded-md hover:bg-brand-deep transition uppercase tracking-wide"
                        >
                            Autentificare
                        </button>
                    </form>

                    {error && (
                        <div className="bg-red-50 text-red-600 p-4 rounded-md text-center mt-6 text-sm border-l-4 border-red-500 font-medium">
                            {error}
                        </div>
                    )}

                    <p className="text-center mt-8 text-gray-neutral">
                        Nu ai cont?{" "}
                        <Link to="/register" className="text-brand-primary font-bold hover:text-brand-deep hover:underline">
                            Creeaza un cont
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
