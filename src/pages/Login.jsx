import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("userEmail")) {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  function validate() {
    let valid = true;
    if (!emailRegex.test(email)) {
      setEmailError("Invalid email");
      valid = false;
    } else {
      setEmailError("");
    }
    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      valid = false;
    } else {
      setPasswordError("");
    }
    return valid;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    localStorage.setItem("userEmail", email);
    navigate("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1a0812]">
      <div className="bg-[#2a1020] p-8 rounded-xl shadow-2xl w-full max-w-sm border border-[#3d1530]">
        <h1 className="text-2xl font-bold mb-6 text-center text-white">Login</h1>
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1 text-pink-200">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#1f0d1a] border border-[#5b2040] rounded-md px-3 py-2 text-white placeholder-pink-900 focus:outline-none focus:ring-2 focus:ring-pink-500"
              placeholder="you@example.com"
            />
            {emailError && (
              <p className="text-pink-400 text-sm mt-1">{emailError}</p>
            )}
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-1 text-pink-200">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#1f0d1a] border border-[#5b2040] rounded-md px-3 py-2 pr-16 text-white placeholder-pink-900 focus:outline-none focus:ring-2 focus:ring-pink-500"
                placeholder="••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-pink-400 hover:text-pink-200 font-medium cursor-pointer"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {passwordError && (
              <p className="text-pink-400 text-sm mt-1">{passwordError}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-linear-to-r from-rose-500 to-pink-400 text-white py-2 rounded-md hover:from-rose-600 hover:to-pink-500 transition font-medium cursor-pointer shadow-lg"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
