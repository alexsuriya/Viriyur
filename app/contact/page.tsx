import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
    return (
        <section className="py-24 bg-white relative z-10 min-h-[80vh] flex items-center">
            <div className="container mx-auto px-6 md:px-12 max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#1a2a44] mb-4">Contact Us</h2>
                    <div className="w-24 h-1.5 bg-[#d4af37] mx-auto rounded-full"></div>
                </div>
                <div className="bg-[#1a2a44] rounded-3xl p-10 md:p-16 text-white shadow-2xl relative overflow-hidden group">
                    {/* Abstract Background Element */}
                    <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                        <svg width="400" height="400" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                        </svg>
                    </div>

                    <h3 className="text-3xl font-bold mb-12 text-[#d4af37] relative z-10 tracking-wide">Get in Touch</h3>
                    <div className="space-y-10 relative z-10">
                        <div className="flex items-start gap-6 group/item cursor-default">
                            <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover/item:bg-[#d4af37] transition-all duration-300 group-hover/item:scale-110">
                                <MapPin className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h4 className="text-xl font-semibold mb-2 text-white">Location</h4>
                                <p className="text-slate-300 text-lg leading-relaxed">Viriyur, Sankarapuram Taluk,<br />Kallakurichi District, Tamil Nadu</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-6 group/item cursor-default">
                            <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover/item:bg-[#d4af37] transition-all duration-300 group-hover/item:scale-110">
                                <Phone className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h4 className="text-xl font-semibold mb-2 text-white">Phone</h4>
                                <p className="text-slate-300 text-lg">+91 93600 64909</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-6 group/item cursor-default">
                            <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover/item:bg-[#d4af37] transition-all duration-300 group-hover/item:scale-110">
                                <Mail className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h4 className="text-xl font-semibold mb-2 text-white">Email</h4>
                                <p className="text-slate-300 text-lg">alex@viriyurchurch.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
