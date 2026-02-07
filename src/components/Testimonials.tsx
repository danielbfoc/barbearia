import { motion } from "framer-motion";
import { Star, User } from "lucide-react";

const testimonials = [
    {
        name: "Carlos Augusto",
        role: "Advogado",
        content: "O melhor corte que já fiz. O ambiente é incrível e o atendimento é impecável.",
        rating: 5,
    },
    {
        name: "Roberto Silva",
        role: "Empresário",
        content: "Profissionais de altíssimo nível. A barba na toalha quente é uma experiência à parte.",
        rating: 5,
    },
    {
        name: "André Vianna",
        role: "Design",
        content: "Estilo e tradição não são apenas um slogan aqui. Recomendo de olhos fechados.",
        rating: 5,
    },
];

export function Testimonials() {
    return (
        <section className="py-24 bg-stone-900/30 text-stone-100 border-y border-stone-900">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-medium text-yellow-600 uppercase tracking-widest mb-3">
                        Depoimentos
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-serif font-bold text-white">
                        O Que Dizem Nossos Clientes
                    </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-stone-950 border border-stone-800 p-8 rounded-lg relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-yellow-600/10 rounded-full blur-2xl"></div>

                            <div className="flex gap-1 text-yellow-600 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-current" />
                                ))}
                            </div>

                            <p className="text-stone-300 mb-8 italic leading-relaxed">
                                "{testimonial.content}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center text-stone-500">
                                    <User className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white text-sm">{testimonial.name}</h4>
                                    <p className="text-stone-500 text-xs">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
