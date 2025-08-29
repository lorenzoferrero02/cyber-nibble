import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { auth } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Le password non corrispondono");
            return;
        }

        try {
            await createUserWithEmailAndPassword(auth, email, password);
            navigate("/home");
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md bg-gray-900/70 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-gray-700"
        >
            <h1 className="text-4xl font-extrabold text-green-400 text-center mb-6 tracking-widest animate-pulse">
                REGISTRATI
            </h1>

            <form className="space-y-5" onSubmit={handleRegister}>
                <div>
                    <label className="text-gray-300 text-sm">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1 transition-all duration-300 hover:ring-green-400"
                        placeholder="you@example.com"
                    />
                </div>

                <div>
                    <label className="text-gray-300 text-sm">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1 transition-all duration-300 hover:ring-green-400"
                        placeholder="••••••••"
                    />
                </div>

                <div>
                    <label className="text-gray-300 text-sm">Conferma Password</label>
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1 transition-all duration-300 hover:ring-green-400"
                        placeholder="••••••••"
                    />
                </div>

                {error && <p className="text-red-500 text-sm">{error}</p>}

                <motion.button
                    whileHover={{ scale: 1.07, boxShadow: "0 0 20px rgba(16,185,129,0.6)" }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="w-full py-3 bg-green-500 hover:bg-green-600 rounded-xl text-black font-semibold transition-all duration-300"
                >
                    Registrati
                </motion.button>
            </form>

        </motion.div>
    );
}
