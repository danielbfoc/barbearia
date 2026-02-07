import { MapPin, Phone, Instagram, Clock } from "lucide-react";
import { Button } from "./ui/button";

interface ContactProps {
    onOpenBooking: () => void;
}

export function Contact({ onOpenBooking }: ContactProps) {
    return (
        <section className="py-24 bg-stone-900/50 text-stone-100">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Info */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-sm font-medium text-yellow-600 uppercase tracking-widest mb-3">
                                Onde Estamos
                            </h2>
                            <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
                                Visite Nossa Barbearia
                            </h3>
                            <p className="text-stone-400 leading-relaxed">
                                Localizada no coração da cidade, nossa barbearia é um refúgio para o homem moderno.
                                Venha nos fazer uma visita, tomar um café e renovar o visual.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-yellow-600 mt-1" />
                                <div>
                                    <h4 className="font-bold text-white">Endereço</h4>
                                    <p className="text-stone-400">Rua das Flores, 123 - Centro <br /> Rio de Janeiro, RJ</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-yellow-600 mt-1" />
                                <div>
                                    <h4 className="font-bold text-white">Contato</h4>
                                    <p className="text-stone-400">(21) 99999-9999</p>
                                    <p className="text-stone-400">contato@barbearia.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Clock className="w-6 h-6 text-yellow-600 mt-1" />
                                <div>
                                    <h4 className="font-bold text-white">Horário</h4>
                                    <p className="text-stone-400">Seg - Sex: 09:00 - 20:00</p>
                                    <p className="text-stone-400">Sáb: 09:00 - 18:00</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <Button size="lg" className="mr-4" onClick={onOpenBooking}>Agendar Agora</Button>
                            <Button variant="outline" size="lg">
                                <Instagram className="w-4 h-4 mr-2" />
                                Seguir
                            </Button>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="h-[400px] w-full rounded-lg overflow-hidden border border-stone-800 bg-stone-800 relative grayscale hover:grayscale-0 transition-all duration-500">
                        <iframe
                            title="Localização da Barbearia"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.296041623706!2d-43.18029968503437!3d-22.90244408501402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x997f5e15157167%3A0x25eee2f169033588!2sCentro%2C%20Rio%20de%20Janeiro%20-%20RJ!5e0!3m2!1sen!2sbr!4v1620000000000!5m2!1sen!2sbr"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
}
