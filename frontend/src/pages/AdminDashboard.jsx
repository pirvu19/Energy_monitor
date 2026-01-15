import { useEffect, useState } from "react";
import api from "../api/axios";
import { logout } from "../utils/auth";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
    const [devices, setDevices] = useState([]);
    const [showDevices, setShowDevices] = useState(false);

    useEffect(() => {
        async function loadData() {
            try {
                const devRes = await api.get("/user/api/user/devices/getAll");
                setDevices(devRes.data);
            } catch (e) {
                console.warn("Eroare devices:", e);
            }
        }

        loadData();
    }, []);

    return (
        <div className="w-full max-w-7xl mx-auto px-6 py-10 font-sans">
            <h2 className="text-4xl font-heading font-bold text-gray-black mb-10 border-b-2 border-gray-medium pb-4">
                Panou Administrator
            </h2>

            {/* Quick Actions Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <Link to="/energy-history" className="group">
                    <div className="bg-white p-6 rounded-lg border-2 border-gray-medium hover:border-brand-primary transition shadow-sm hover:shadow-md h-full flex flex-col items-center text-center">
                        <div className="bg-brand-very-light p-4 rounded-full mb-4 group-hover:bg-brand-primary transition">
                            <svg className="w-8 h-8 text-brand-primary group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                        </div>
                        <h3 className="font-bold text-lg text-gray-dark mb-2">Consum Zilnic</h3>
                        <p className="text-sm text-gray-neutral">Vezi graficele de consum</p>
                    </div>
                </Link>

                <Link to="/add-device" className="group">
                    <div className="bg-white p-6 rounded-lg border-2 border-gray-medium hover:border-brand-primary transition shadow-sm hover:shadow-md h-full flex flex-col items-center text-center">
                        <div className="bg-brand-very-light p-4 rounded-full mb-4 group-hover:bg-brand-primary transition">
                            <svg className="w-8 h-8 text-brand-primary group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                        </div>
                        <h3 className="font-bold text-lg text-gray-dark mb-2">Adauga Device</h3>
                        <p className="text-sm text-gray-neutral">Inregistreaza un nou device</p>
                    </div>
                </Link>

                <Link to="/admin/devices" className="group">
                    <div className="bg-white p-6 rounded-lg border-2 border-gray-medium hover:border-brand-primary transition shadow-sm hover:shadow-md h-full flex flex-col items-center text-center">
                        <div className="bg-brand-very-light p-4 rounded-full mb-4 group-hover:bg-brand-primary transition">
                            <svg className="w-8 h-8 text-brand-primary group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
                        </div>
                        <h3 className="font-bold text-lg text-gray-dark mb-2">Gestioneaza Device-uri</h3>
                        <p className="text-sm text-gray-neutral">Editeaza sau sterge device-uri</p>
                    </div>
                </Link>

                <Link to="/admin/users" className="group">
                    <div className="bg-white p-6 rounded-lg border-2 border-gray-medium hover:border-brand-primary transition shadow-sm hover:shadow-md h-full flex flex-col items-center text-center">
                        <div className="bg-brand-very-light p-4 rounded-full mb-4 group-hover:bg-brand-primary transition">
                            <svg className="w-8 h-8 text-brand-primary group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                        </div>
                        <h3 className="font-bold text-lg text-gray-dark mb-2">Gestioneaza Utilizatori</h3>
                        <p className="text-sm text-gray-neutral">Administreaza conturile</p>
                    </div>
                </Link>
            </div>

            {/* Device List Toggle Section */}
            <div className="bg-white p-8 rounded-md border-2 border-gray-medium">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-heading font-bold text-gray-dark flex items-center gap-3">
                        Lista Rapida Device-uri
                    </h3>
                    <button
                        onClick={() => setShowDevices(!showDevices)}
                        className="px-6 py-2 bg-gray-light text-brand-primary font-bold rounded-md hover:bg-brand-very-light transition border-2 border-transparent hover:border-brand-primary uppercase tracking-wide text-sm flex items-center gap-2"
                    >
                        {showDevices ? (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path></svg>
                                Ascunde Lista
                            </>
                        ) : (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                Vezi Toate ({devices.length})
                            </>
                        )}
                    </button>
                </div>

                {showDevices && (
                    <div className="animate-fade-in-down">
                        {devices.length > 0 ? (
                            <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {devices.map((d) => (
                                    <li key={d.id} className="bg-gray-light p-4 rounded-md border border-gray-medium font-medium text-gray-black flex justify-between items-center">
                                        <span>{d.name}</span>
                                        <span className="text-xs bg-brand-very-light text-brand-strong px-2 py-1 rounded-full font-bold">{d.maxConsumption} W</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-neutral italic">Nu exista device-uri inregistrate.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
