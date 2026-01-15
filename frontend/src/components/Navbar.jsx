// Navbar modern cu Tailwind
// Comentarii in romana fara diacritice

import { Link, useNavigate, useLocation } from "react-router-dom";
import { logout, getUserInfo } from "../utils/auth";

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const user = getUserInfo();

    // buton back - merge o pagina inapoi
    const handleBack = () => navigate(-1);

    // buton logout - sterge token si duce la login
    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="bg-white border-b-2 border-brand-primary sticky top-0 z-50 font-sans">
            <div className="w-full px-6 py-4 flex items-center justify-between">
                {/* Stanga */}
                <div className="flex items-center gap-6">
                    {location.pathname !== "/login" && location.pathname !== "/register" && (
                        <button
                            onClick={handleBack}
                            className="text-sm font-bold px-4 py-2 bg-gray-soft hover:bg-gray-medium text-gray-dark rounded-md transition uppercase tracking-wide"
                        >
                            Inapoi
                        </button>
                    )}
                    <Link
                        to="/"
                        className="text-2xl font-heading font-bold tracking-tight text-brand-primary hover:text-brand-deep transition"
                    >
                        Energy Monitor
                    </Link>
                    {user && (
                        <Link
                            to="/alerts"
                            className="text-base font-medium text-gray-600 hover:text-red-600 transition flex items-center gap-1"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                            Alerts
                        </Link>
                    )}
                </div>

                {/* Dreapta */}
                {user && (
                    <div className="flex items-center gap-6">
                        <span className="text-sm font-medium text-gray-neutral">
                            <span className="font-bold text-brand-primary uppercase tracking-wider text-xs bg-brand-very-light px-2 py-1 rounded-sm mr-2">
                                {user.role?.replace("ROLE_", "")}
                            </span>
                            {user.sub}
                        </span>
                        <button
                            onClick={handleLogout}
                            className="px-5 py-2 bg-brand-primary text-white hover:bg-brand-deep rounded-md text-sm transition font-bold uppercase tracking-wide"
                        >
                            Logout
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
}
