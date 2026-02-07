import { Button } from "./ui/button";
import { motion } from "framer-motion";


interface HeroProps {
    onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center text-center">
            {/* Background Image with Overlay */}
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0 bg-stone-900">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-stone-800 via-stone-950 to-stone-950 z-10" />
            </div>

            {/* Content */}
            <div className="relative z-20 container mx-auto px-4 flex flex-col items-center gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-yellow-600 font-medium tracking-[0.2em] uppercase text-sm md:text-base mb-4 block">
                        Estilo & Tradição Desde 2024
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-serif text-white tracking-tight mb-6">
                        A Arte do <br />
                        <span className="text-yellow-600">Corte Clássico</span>
                    </h1>
                    <p className="text-stone-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8">
                        Uma experiência de barbearia premium onde a tradição encontra o estilo moderno.
                        Relaxe, tome uma bebida e deixe-nos cuidar do seu visual.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                >
                    <Button size="lg" className="h-14 px-8 text-lg w-full sm:w-auto" onClick={onOpenBooking}>
                        Agendar Horário
                    </Button>
                    <Button variant="outline" size="lg" className="h-14 px-8 text-lg w-full sm:w-auto border-stone-600 text-stone-300 hover:text-white hover:bg-stone-800 hover:border-stone-500">
                        Nossos Serviços
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
