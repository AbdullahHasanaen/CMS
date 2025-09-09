import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return alert("Please enter email");
    if (!password) return alert("Please enter password");

    const payload = { email, password };
    console.log("Submitting:", payload);
    navigate('/dashboard');

    setEmail("");
    setPassword("");
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow ">
      <h2 className="text-2xl font-semibold mb-6 text-gray-700">Login</h2>

      <form className="space-y-5" onSubmit={handleSubmit}>
        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email} // ربط مع state
            onChange={(e) => setEmail(e.target.value)} // تحديث state
            placeholder="Enter your email"
            className="w-full p-2 rounded border border-gray-300 bg-white text-gray-700 shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password} // ربط مع state
            onChange={(e) => setPassword(e.target.value)} // تحديث state
            placeholder="Enter your password"
            className="w-full p-2 rounded border border-gray-300 bg-white text-gray-700 shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        
        <button
          type="submit"
          className="w-full mt-4 py-3 px-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700
                     focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
