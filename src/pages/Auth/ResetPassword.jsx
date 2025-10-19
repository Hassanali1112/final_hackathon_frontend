// src/pages/ResetPassword.jsx
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`http://localhost:6392/api/v1/users/reset-password/${token}`, {
        password,
      });
      console.log(res)
      setMessage(res.data.message);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setMessage("Token is invalid or expired.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4">
      <div className="bg-blue-200 p-8 rounded-2xl shadow-xl max-w-md w-full space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Reset Password
        </h2>
        <form onSubmit={handleReset} className="space-y-4">
          <input
            type="password"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-700 text-white py-2 rounded-md"
          >
            Reset Password
          </button>
        </form>
        {message && <p className="text-center text-green-600">{message}</p>}
      </div>
    </div>
  );
};

export default ResetPassword;
