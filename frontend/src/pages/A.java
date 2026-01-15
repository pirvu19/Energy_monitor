import { useState } from "react";
import api from "../api/axios";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", form);
      setMessage("Cont creat cu succes!");
    } catch {
      setMessage("Eroare la inregistrare!");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "100px auto" }}>
      <h2>Inregistrare</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Nume" onChange={handleChange} /><br />
        <input name="email" placeholder="Email" onChange={handleChange} /><br />
        <input name="password" type="password" placeholder="Parola" onChange={handleChange} /><br />
        <button type="submit">Creeaza cont</button>
      </form>
      <p>{message}</p>
    </div>
  );
}
