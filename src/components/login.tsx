import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [showEye, setShowEye] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return alert("Please enter email");
    if (!password) return alert("Please enter password");

    const payload = { email, password };
    console.log("Submitting:", payload);
    navigate("/dashboard");

    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex items-center justify-center min-h-screen min-w-screen bg-gray-100">
      <div className="max-w-md w-full p-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold mb-6 text-gray-700 text-center">
          Login
        </h2>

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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
            <div className="relative bg-transparent">
              <input
                id="password"
                type={showEye ? "text" : "password"}  // ✅ تعديل الاتجاه
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full p-2 pr-10 rounded border border-gray-300 bg-white text-gray-700 shadow-sm
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />

              {/* زر إظهار/إخفاء الباسوورد */}
              <button
                onClick={() => setShowEye(!showEye)}
                type="button"
                className="absolute inset-y-0 right-2 flex items-center 
                           p-[-5] border-0 bg-transparent cursor-pointer 
                           focus:outline-none focus:ring-0 hover:border-0 bg-transparent"
              >
                {showEye ? (
                  <img
                    src="/assets/icons/eye-close.svg"
                    alt="Hide password"
                    className="w-5 h-5 bg-transparent"
                  />
                ) : (
                  <img
                    src="/assets/icons/eye-open.svg"
                    alt="Show password"
                    className="w-5 h-5 bg-transparent"
                  />
                )}
              </button>

            </div>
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
    </div>
  );
}
