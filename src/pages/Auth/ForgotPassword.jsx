// src/pages/ForgotPassword.jsx
import { useState } from "react";
import axios from "axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:6392/api/v1/users/forgot-password",
        { email }
      );
      console.log(res)
      setMessage(res.data.message);
    } catch (err) {
      setMessage("Something went wrong.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4">
      <div className="bg-blue-200 p-8 rounded-2xl shadow-xl max-w-md w-full space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Forgot Password
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Enter your email or user name"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-2 rounded-md"
          >
            Send Reset Link
          </button>
        </form>
        {message && <p className="text-center text-green-600">{message}</p>}
      </div>
    </div>
  );
};

export default ForgotPassword;
