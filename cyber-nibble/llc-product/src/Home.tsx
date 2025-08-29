// Home.tsx
import { motion } from "framer-motion";

const tools = [
    { name: "Domain Scan", description: "Analizza qualsiasi dominio", route: "/domain-scan" },
    { name: "IP Lookup", description: "Scopri informazioni sugli IP", route: "/ip-lookup" },
    { name: "SSL Checker", description: "Controlla certificati SSL", route: "/ssl-checker" },
    { name: "DNS Info", description: "Recupera record DNS", route: "/dns-info" },
];

export default function Home() {
    return (
        <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-gray-100 overflow-hidden">
            {/* Sfondo dinamico */}
            <div className="absolute inset-0">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-32 -left-32 w-96 h-96 bg-green-500/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-0 right-0 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl"
                />
            </div>

            {/* Navbar */}
            <nav className="relative flex justify-between items-center p-6 z-10">
                <h1 className="text-3xl font-extrabold text-green-400 tracking-widest">Cyber Nibble</h1>
                <div className="space-x-4">
                    <a href="/home" className="hover:text-green-300 transition">Home</a>
                    <a href="/profile" className="hover:text-green-300 transition">Profilo</a>
                    <a href="/logout" className="hover:text-green-300 transition">Logout</a>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative z-10 text-center py-20 px-4">
                <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-green-400 animate-pulse">
                    Benvenuto in Cyber Nibble
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl">
                    L'hub definitivo per strumenti di analisi avanzata: domini, IP, SSL e molto altro, tutto a portata di click.
                </p>
            </section>

            {/* Tools Grid */}
            <section className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-8 py-12">
                {tools.map((tool, i) => (
                    <motion.div
                        key={tool.name}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1, duration: 0.6 }}
                        whileHover={{
                            scale: 1.08,
                            rotate: 1,
                            boxShadow: "0 0 30px rgba(16,185,129,0.7)"
                        }}
                        className="bg-gray-800/70 backdrop-blur-lg p-6 rounded-3xl cursor-pointer border border-gray-700 hover:border-green-400 transition-all"
                        onClick={() => window.location.href = tool.route}
                    >
                        <h3 className="text-2xl font-bold text-green-400 mb-2">{tool.name}</h3>
                        <p className="text-gray-400">{tool.description}</p>
                    </motion.div>
                ))}
            </section>

            {/* Footer */}
            <footer className="relative z-10 text-center p-6 text-gray-500 border-t border-gray-700">
                &copy; 2025 Cyber Nibble. Tutti i diritti riservati.
            </footer>
        </div>
    );
}
