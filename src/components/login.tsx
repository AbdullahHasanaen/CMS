import { User } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";




async function validateEmail(username: string , password: string) {
  try {
    
    const requistOptions = {
      method: 'POST',
      headers:{
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({username,password})
      
    }
    const res = await fetch("https://cms.go.iq/api/Auth/login", requistOptions);
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const data = await res.json();
    localStorage.setItem("token", data.token);
    console.log("Success:", data);
    return data;
  } catch (err: string | any) {
    console.error("Error:", err.message);
    alert("UserName or password is un corect");
    throw err;
      }
}
export default function Login() {

  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [showEye, setShowEye] = useState(false);

   const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) return alert("Please enter username");
    if (!password) return alert("Please enter password");

     try {
      const result = await validateEmail(username, password);
      console.log("Login Result:", result);

      // روح للداشبورد بعد نجاح تسجيل الدخول
      navigate("/dashboard");
    } catch (error) {
      console.error("UserName or password is un corect", error);
    }



    setUsername("");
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
              htmlFor="username"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              UserName
            </label>
            <input
              id="ueserName"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="w-full p-2 rounded border border-gray-300 bg-white text-gray-700 shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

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
                type={showEye ? "text" : "password"}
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
