import { Facebook, Instagram, Twitter, Scissors } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-900">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">

                    {/* Logo & Tagline */}
                    <div className="text-center md:text-left">
                        <div className="flex items-center gap-2 justify-center md:justify-start text-yellow-600 mb-2">
                            <Scissors className="w-5 h-5" />
                            <span className="text-lg font-serif font-bold tracking-wider">BARBER</span>
                        </div>
                        <p className="text-sm">Estilo & Tradição desde 2024.</p>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex gap-8 text-sm font-medium">
                        <a href="#home" className="hover:text-yellow-600 transition-colors">Início</a>
                        <a href="#services" className="hover:text-yellow-600 transition-colors">Serviços</a>
                        <a href="#contact" className="hover:text-yellow-600 transition-colors">Contato</a>
                    </div>

                    {/* Socials */}
                    <div className="flex gap-4">
                        <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-yellow-600 hover:text-stone-950 transition-all duration-300">
                            <Instagram className="w-5 h-5" />
                        </a>
                        <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-yellow-600 hover:text-stone-950 transition-all duration-300">
                            <Facebook className="w-5 h-5" />
                        </a>
                        <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-yellow-600 hover:text-stone-950 transition-all duration-300">
                            <Twitter className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-stone-900 text-center text-xs text-stone-600">
                    <p>&copy; 2024 BarberShop Premium. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
