import { motion, AnimatePresence } from "framer-motion";
import { X, Home, Scissors, MapPin, Calendar, Clock } from "lucide-react";
import { Button } from "./ui/button";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onOpenBooking: () => void;
}

export function Sidebar({ isOpen, onClose, onOpenBooking }: SidebarProps) {
    const menuItems = [
        { icon: <Home className="w-5 h-5" />, label: "Início", href: "#home" },
        { icon: <Scissors className="w-5 h-5" />, label: "Serviços", href: "#services" },
        { icon: <MapPin className="w-5 h-5" />, label: "Contato", href: "#contact" },
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden"
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        transition={{ type: "spring", damping: 20, stiffness: 100 }}
                        className="fixed top-0 left-0 h-full w-[280px] bg-stone-950 border-r border-stone-800 z-50 p-6 shadow-2xl"
                    >
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-xl font-serif font-bold text-yellow-600 tracking-wider">
                                BARBER
                            </h2>
                            <button
                                onClick={onClose}
                                className="text-stone-400 hover:text-white transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <nav className="space-y-6">
                            <div className="space-y-2">
                                {menuItems.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        onClick={onClose}
                                        className="flex items-center gap-3 px-4 py-3 text-stone-300 hover:bg-stone-900 hover:text-yellow-600 rounded-lg transition-colors group"
                                    >
                                        <span className="group-hover:text-yellow-600 transition-colors">
                                            {item.icon}
                                        </span>
                                        <span className="font-medium">{item.label}</span>
                                    </a>
                                ))}
                            </div>

                            <div className="pt-6 border-t border-stone-800">
                                <div className="mb-6">
                                    <div className="flex items-center gap-3 text-stone-400 mb-2 px-4">
                                        <Clock className="w-4 h-4" />
                                        <span className="text-sm">Aberto hoje até 20:00</span>
                                    </div>
                                </div>

                                <Button
                                    className="w-full h-12 text-lg"
                                    onClick={() => {
                                        onClose();
                                        onOpenBooking();
                                    }}
                                >
                                    <Calendar className="w-5 h-5 mr-2" />
                                    Agendar
                                </Button>
                            </div>
                        </nav>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
