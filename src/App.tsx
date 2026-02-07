import { useState } from "react";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Contact } from "./components/Contact";
import { BookingModal } from "./components/BookingModal";
import { Sidebar } from "./components/Sidebar";
import { Testimonials } from "./components/Testimonials";
import { Footer } from "./components/Footer";
import { Menu } from "lucide-react";

function App() {
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <main className="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-yellow-600/30 relative">
            {/* Noise Texture */}
            <div className="fixed inset-0 z-40 pointer-events-none opacity-[0.03] mix-blend-overlay"
                style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}>
            </div>

            <button
                onClick={() => setIsSidebarOpen(true)}
                aria-label="Abrir Menu"
                className="fixed top-4 left-4 z-40 p-2 bg-stone-950/80 backdrop-blur-md rounded-md border border-stone-800 text-yellow-600 hover:bg-stone-900 transition-colors"
            >
                <Menu className="w-6 h-6" />
            </button>

            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                onOpenBooking={() => setIsBookingOpen(true)}
            />

            <div id="home">
                <Hero onOpenBooking={() => setIsBookingOpen(true)} />
            </div>

            <div id="services">
                <Services />
            </div>

            <Testimonials />

            <div id="contact">
                <Contact onOpenBooking={() => setIsBookingOpen(true)} />
            </div>

            <Footer />

            <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
        </main>
    )
}

export default App
