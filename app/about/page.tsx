import churchImg1 from "../Images/church-1.jpg";

export default function AboutPage() {
    return (
        <section className="py-24 bg-slate-50 min-h-[80vh] flex items-center">
            <div className="container mx-auto px-6 md:px-12 max-w-7xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#1a2a44] mb-4">About Viriyur</h2>
                    <div className="w-24 h-1.5 bg-[#d4af37] mx-auto rounded-full"></div>
                </div>
                <div className="flex flex-col-reverse lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/2 space-y-6">
                        <p className="text-xl text-slate-600 leading-relaxed">
                            Viriyur is a beautiful village nestled in nature, known for its deep-rooted spiritual traditions and the iconic Catholic Church that has stood as a beacon of hope for generations.
                        </p>
                        <p className="text-xl text-slate-600 leading-relaxed">
                            The community here is vibrant and welcoming, with a culture that blends historical values with modern life. The serene environment makes it a perfect place for spiritual reflection and peace.
                        </p>
                    </div>
                    <div className="lg:w-1/2 relative group rounded-3xl z-10">
                        <div className="absolute inset-0 bg-[#d4af37] rounded-3xl transform translate-x-4 translate-y-4 -z-10 opacity-20 transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-6"></div>
                        <img 
                            src={churchImg1.src} 
                            alt="Viriyur Landscape" 
                            className="w-full rounded-3xl shadow-2xl object-cover h-[450px]"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
