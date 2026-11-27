import historyimage from "../Images/slider/1.png";

export default function HistoryPage() {
    return (
        <section className="py-16 md:py-20 bg-[#f0f4f8] relative overflow-hidden min-h-[calc(100svh-5rem)] flex flex-col justify-center">

            <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#e2e8f0] rounded-full opacity-50 blur-3xl pointer-events-none"></div>

            <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-[#e2e8f0] rounded-full opacity-50 blur-3xl pointer-events-none"></div>

            <div className="px-6 md:px-12 max-w-6xl mx-auto relative z-10">

                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#1a2a44] mb-4">
                        Our History
                    </h2>

                    <div className="w-24 h-1.5 bg-[#d4af37] mx-auto rounded-full"></div>
                </div>

                {/* Left Content + Right Image */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

                    {/* LEFT - Content */}
                    <div className="relative">

                        <div className="absolute top-0 left-0 text-8xl text-[#d4af37] opacity-20 font-serif pointer-events-none">
                            &quot;
                        </div>

                        <div className="relative z-10">

                            <p className="text-lg md:text-xl text-slate-700 leading-relaxed mb-8">
                                Viriyur is a historic village located in Sankarapuram Taluk of Kallakurichi District, Tamil Nadu.
                                It has a rich cultural, religious, and educational heritage.
                                <b>Historically, the region was part of Nadu Nadu, between Chola Nadu and Thondai Nadu.
                                    The area was influenced by the Cholas, Pallavas, Nayaks of Gingee, and Arcot Nawabs.
                                    During British rule, it formed part of the South Arcot District.</b>
                                <span style={{ color: "red" }}><b>Viriyur is well known for its religious traditions and Our Lady of Refuge Church.</b></span>
                                The church has played an important role in the spiritual and social life of the community.
                                Educational institutions have also contributed significantly to the development of Viriyur.
                                Today, Viriyur continues to preserve its cultural heritage while progressing with Kallakurichi District.
                            </p>
                        </div>
                    </div>

                    {/* RIGHT - Image */}
                    <div className="w-full h-[700px] md:h-[400px] overflow-hidden rounded-2xl">
                        <img
                            src={historyimage.src}
                            alt="Viriyur History"
                            className="w-full h-full object-cover"
                        />
                    </div>

                </div>

            </div>
        </section>
    );
}