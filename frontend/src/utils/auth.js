import { jwtDecode } from "jwt-decode";

// returneaza tokenul salvat in localStorage
export const getToken = () => localStorage.getItem("token");

// decodeaza tokenul JWT si returneaza informatiile (email, role, userId)
export const getUserInfo = () => {
    const token = getToken();
    if (!token) return null;
    try {
        return jwtDecode(token);
    } catch (err) {
        console.error("Eroare la decodare token:", err);
        return null;
    }
};

// sterge tokenul si redirectioneaza catre login
export const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
};
