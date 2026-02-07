import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Phone, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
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
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-stone-900 border border-yellow-600/30 rounded-lg shadow-2xl z-50 p-6 overflow-hidden"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute right-4 top-4 text-stone-400 hover:text-white transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="text-center mb-8">
                            <Calendar className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
                            <h2 className="text-2xl font-serif font-bold text-white mb-2">
                                Agendar Horário
                            </h2>
                            <p className="text-stone-400 text-sm">
                                Escolha a melhor forma para garantir seu visual.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <Button
                                size="lg"
                                className="w-full bg-green-600 hover:bg-green-700 text-white h-14 text-lg"
                                onClick={() => window.open("https://wa.me/5521999999999", "_blank")}
                            >
                                <MessageCircle className="w-6 h-6 mr-3" />
                                Agendar pelo WhatsApp
                            </Button>

                            <Button
                                variant="outline"
                                size="lg"
                                className="w-full border-stone-600 text-stone-300 hover:text-white hover:bg-stone-800 h-14 text-lg"
                                onClick={() => window.location.href = "tel:+5521999999999"}
                            >
                                <Phone className="w-6 h-6 mr-3" />
                                Ligar Agora
                            </Button>
                        </div>

                        <div className="mt-8 pt-6 border-t border-stone-800 text-center">
                            <p className="text-stone-500 text-xs">
                                Segunda a Sexta: 09:00 - 20:00 <br />
                                Sábado: 09:00 - 18:00
                            </p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
