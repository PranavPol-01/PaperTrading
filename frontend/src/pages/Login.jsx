import { useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../auth/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      console.log('Attempting login with:', { username, password });
      const res = await api.post("/auth/login", { username, password });
      console.log('Login successful:', res.data);
      login(res.data.token);
      navigate("/dashboard");
    } catch (error) {
      console.error('Login error:', error.response?.data || error.message);
      if (error.response?.status === 403) {
        alert('Invalid username or password');
      } else if (error.response?.status === 400) {
        alert('Invalid request format');
      } else {
        alert('Login failed: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-2xl font-semibold text-center mb-6">Login</h2>

        <input
          className="w-full mb-4 p-2 border rounded"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="w-full mb-4 p-2 border rounded"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Login
        </button>

        <div className="mt-4 text-center">
          <Link to="/register" className="text-blue-600 hover:text-blue-700">
            Don't have an account? Register
          </Link>
        </div>
      </div>
    </div>
  );
}
