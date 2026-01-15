import { useEffect, useState } from "react";
import api from "../api/axios";
import { logout } from "../utils/auth";
import { Link } from "react-router-dom";

export default function MyDevices() {
    const [devices, setDevices] = useState([]);

    useEffect(() => {
        api.get("/user/api/user/devices/getAll")
            .then((res) => setDevices(res.data))
            .catch((err) => {
                if (err.response?.status === 401) logout();
            });
    }, []);

    return (

        <div className="w-full max-w-7xl mx-auto px-6 py-10 font-sans">
            <div className="flex justify-between items-center mb-10 border-b-2 border-gray-medium pb-4">
                <h2 className="text-4xl font-heading font-bold text-gray-black">
                    Device-urile mele
                </h2>
                <Link to="/energy-history">
                    <button className="px-6 py-3 bg-brand-primary text-white font-bold rounded-md hover:bg-brand-deep transition uppercase tracking-wide text-sm">
                        Vezi consumul zilnic
                    </button>
                </Link>
            </div>

            {devices.length === 0 ? (
                <div className="bg-gray-light border-2 border-dashed border-gray-medium rounded-md p-12 text-center">
                    <p className="text-gray-neutral text-xl font-medium">Nu ai device-uri asociate.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {devices.map((d) => (
                        <div
                            key={d.id}
                            className="bg-white border-2 border-gray-medium rounded-md p-8 hover:border-brand-primary transition duration-300 group"
                        >
                            <h3 className="text-2xl font-heading font-bold text-gray-dark mb-4 group-hover:text-brand-primary transition">
                                {d.name}
                            </h3>
                            <div className="bg-gray-light p-4 rounded border border-gray-medium mb-4">
                                <p className="text-gray-neutral text-sm uppercase tracking-wider font-bold mb-1">
                                    Consum maxim
                                </p>
                                <p className="text-2xl font-bold text-brand-strong">
                                    {d.maxConsumption} <span className="text-base font-normal text-gray-dark">W</span>
                                </p>
                            </div>
                            {d.description && (
                                <p className="text-gray-neutral text-sm italic border-t border-gray-medium pt-4">
                                    {d.description}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
