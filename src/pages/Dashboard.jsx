import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("userEmail");
    if (!stored) {
      navigate("/login", { replace: true });
    } else {
      setEmail(stored);
    }
  }, [navigate]);

  function handleLogout() {
    localStorage.removeItem("userEmail");
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1a0812]">
      <div className="bg-[#2a1020] p-8 rounded-xl shadow-2xl w-full max-w-sm text-center border border-[#3d1530]">
        <h1 className="text-2xl font-bold mb-2 text-white">Welcome!</h1>
        <p className="text-pink-300 text-sm mb-1">Signed in as</p>
        <p className="text-pink-400 font-semibold text-lg mb-6 break-all">
          {email}
        </p>
        <button
          onClick={handleLogout}
          className="w-full bg-linear-to-r from-rose-500 to-pink-400 text-white py-2 rounded-md hover:from-rose-600 hover:to-pink-500 transition font-medium cursor-pointer shadow-lg"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
