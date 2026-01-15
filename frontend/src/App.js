import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";         // 👈
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyDevices from "./pages/MyDevices";
import AdminDashboard from "./pages/AdminDashboard";
import AdminDevices from "./pages/AdminDevices";
import AdminUsers from "./pages/AdminUsers";
import AddDevice from "./pages/AddDevice";
import EnergyHistory from "./pages/EnergyHistory";
import AlertHistory from "./pages/AlertHistory";
import ChatComponent from "./components/ChatComponent";
import AdminChatComponent from "./components/AdminChatComponent";
import NotificationComponent from "./components/NotificationComponent";


import './index.css';

function App() {
    return (
        <BrowserRouter>
            <Navbar />                                   {/* 👈 */}
            <div className="max-w-5xl mx-auto px-4">     {/* container central */}
                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/devices" element={<MyDevices />} />
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="/admin/devices" element={<AdminDevices />} />
                    <Route path="/admin/users" element={<AdminUsers />} />
                    <Route path="/add-device" element={<AddDevice />} />
                    <Route path="/energy-history" element={<EnergyHistory />} />
                    <Route path="/alerts" element={<AlertHistory />} />

                </Routes>
            </div>
            <ChatComponent />
            <AdminChatComponent />
            <NotificationComponent />
        </BrowserRouter>
    );
}
export default App;
