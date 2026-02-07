import { motion } from "framer-motion";
import { Scissors, Zap, Ruler, Crown } from "lucide-react";

const services = [
    {
        icon: <Scissors className="w-6 h-6" />,
        title: "Corte Clássico",
        price: "R$ 60",
        description: "Corte tradicional com acabamento na tesoura e navalha.",
    },
    {
        icon: <Ruler className="w-6 h-6" />,
        title: "Barba Real",
        price: "R$ 45",
        description: "Modelagem completa, toalha quente e massagem facial.",
    },
    {
        icon: <Crown className="w-6 h-6" />,
        title: "Combo Royal",
        price: "R$ 95",
        description: "A experiência completa: Corte de cabelo e barba real.",
    },
    {
        icon: <Zap className="w-6 h-6" />,
        title: "Acabamento",
        price: "R$ 25",
        description: "Apenas o pezinho e acabamento rápido.",
    },
];

export function Services() {
    return (
        <section className="py-24 bg-stone-950 text-stone-100">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-medium text-yellow-600 uppercase tracking-widest mb-3">
                        Nossos Serviços
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-serif font-bold text-white">
                        Menu de Cortes
                    </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-stone-900/50 border border-stone-800 p-8 rounded-lg hover:border-yellow-600/50 transition-all duration-300 group hover:-translate-y-2 hover:shadow-[0_0_30px_-10px_rgba(202,138,4,0.3)]"
                        >
                            <div className="w-12 h-12 bg-stone-800 rounded-full flex items-center justify-center text-yellow-600 mb-6 group-hover:bg-yellow-600 group-hover:text-stone-950 transition-colors duration-300">
                                {service.icon}
                            </div>
                            <h4 className="text-xl font-bold text-white mb-2">{service.title}</h4>
                            <p className="text-3xl font-serif text-yellow-600 mb-4">{service.price}</p>
                            <p className="text-stone-400 text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
