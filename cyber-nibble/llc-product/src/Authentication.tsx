import { useState } from "react";
import Login from "./Login";       // il tuo componente Authentication originale
import Register from "./Register"; // il componente registrazione

export default function Authentication() {
    const [isRegister, setIsRegister] = useState(false);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800 relative overflow-hidden">
            {/* Sfondo dinamico (puoi lasciare quello che avevi) */}
            <div className="absolute inset-0">
                <div className="absolute -top-32 -left-32 w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-spin-slow" />
                <div className="absolute bottom-0 right-0 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl animate-spin-slow-reverse" />
            </div>

            {/* Card principale: login o registrazione */}
            <div className="w-full max-w-md z-10">
                {isRegister ? (
                    <Register />
                ) : (
                    <Login />
                )}

                {/* Toggle tra login e registrazione */}
                <p className="text-center text-gray-400 text-sm mt-4">
                    {isRegister ? "Hai già un account?" : "Non hai un account?"}{" "}
                    <button
                        onClick={() => setIsRegister(!isRegister)}
                        className="text-green-400 hover:underline"
                    >
                        {isRegister ? "Accedi" : "Registrati"}
                    </button>
                </p>
            </div>
        </div>
    );
}
