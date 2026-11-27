"use client";

import { useState, useEffect } from "react";
import { Play, ArrowRight, X } from "lucide-react";
import Link from "next/link";
import HeroSlider from "./components/HeroSlider";
import churchImg from "./Images/church.jpg"; // Thumbnail for the Video Box
import churchImg1 from "./Images/church-1.jpg";

function parseVideoSource(input: string): { isYouTube: boolean; embedUrl: string } {
    if (!input) return { isYouTube: false, embedUrl: "" };

    let clean = input.trim();

    // 1. If full <iframe> embed code was pasted, extract the src URL
    const iframeSrc = clean.match(/<iframe[^>]*\ssrc=["']([^"']+)["']/i);
    if (iframeSrc && iframeSrc[1]) {
        clean = iframeSrc[1];
    }

    // 2. Extract 11-character YouTube video ID from various YouTube URL formats
    const ytRegex = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i;
    const match = clean.match(ytRegex);

    if (match && match[1]) {
        return {
            isYouTube: true,
            embedUrl: `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0`,
        };
    }

    // 3. If raw 11-char ID is passed directly
    if (/^[a-zA-Z0-9_-]{11}$/.test(clean)) {
        return {
            isYouTube: true,
            embedUrl: `https://www.youtube.com/embed/${clean}?autoplay=1&rel=0`,
        };
    }

    // 4. Default to direct video file (e.g. .mp4, .webm)
    return {
        isYouTube: false,
        embedUrl: clean,
    };
}

export default function Home() {
    // You can set ANY YouTube URL (copy link, browser link, embed link, or iframe snippet) or local video file here:
    const [videoUrl, setVideoUrl] = useState("https://youtu.be/u96kVACBSho?si=KP9Zx_Rjy8in2qv1");
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedGalleryImage, setSelectedGalleryImage] = useState<string | null>(null);

    const videoData = parseVideoSource(videoUrl);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setModalOpen(false);
                setSelectedGalleryImage(null);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    useEffect(() => {
        if (modalOpen || selectedGalleryImage) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [modalOpen, selectedGalleryImage]);

    return (
        <div className="bg-slate-50 font-sans pb-10">
            {/* 1) The interactive full-page image slider */}
            <HeroSlider />

            {/* 2) Video & Upcoming Event Section */}
            <section className="py-20 bg-white relative -mt-10 mx-4 lg:mx-auto max-w-7xl rounded-2xl shadow-xl z-20">
                <div className="container mx-auto px-6 md:px-12">
                    <div className="flex flex-col lg:flex-row gap-12 items-stretch">

                        {/* Video Box */}
                        <div
                            className="lg:w-5/12 w-full relative cursor-pointer rounded-2xl overflow-hidden shadow-xl bg-black h-[350px] md:h-[400px] group"
                            onClick={() => setModalOpen(true)}
                        >
                            <img
                                src={churchImg.src}
                                alt="Viriyur Church Video"
                                className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-[#d4af37]/90 rounded-full flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.5)]">
                                <Play className="w-8 h-8 ml-1" fill="currentColor" />
                            </div>
                        </div>

                        {/* News Card */}
                        <div className="lg:w-7/12 flex flex-col justify-center">
                            <div className="bg-slate-50 p-8 md:p-10 border-l-4 border-[#d4af37] rounded-xl h-full shadow-sm hover:shadow-md transition-all">

                                <h3 className="text-[#1a2a44] text-3xl md:text-4xl font-bold mb-6 leading-tight">
                                    April 30 Festivel Celebration
                                </h3>
                                <p className="text-lg leading-relaxed text-slate-600 mb-6">
                                    Join us for the grand annual festival at Viriyur! The upcoming April 30th celebration marks a
                                    significant milestone in our spiritual heritage. Expect traditional processions, sacred prayers,
                                    and a community feast that brings everyone together.
                                </p>
                                <p className="text-lg leading-relaxed text-slate-600">
                                    Experience the joy and fervor of our locality as we celebrate the blessings and history of our
                                    beautiful church. Mark your calendars for an unforgettable day of faith and unity.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3) Latest News & Blog Section */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-6 md:px-12 max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-[#1a2a44] mb-4">Latest News & Events</h2>
                        <div className="w-24 h-1.5 bg-[#d4af37] mx-auto rounded-full"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {/* Blog Card 1 */}
                        <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer border border-slate-100">
                            <div className="h-56 overflow-hidden relative">
                                <img src={churchImg.src} alt="News 1" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-md text-sm font-bold text-[#1a2a44]">
                                    Apr 15, 2026
                                </div>
                            </div>
                            <div className="p-8">
                                <span className="text-[#d4af37] text-sm font-bold uppercase tracking-wider mb-2 block">Parish Update</span>
                                <h3 className="text-2xl font-bold text-[#1a2a44] mb-4 group-hover:text-[#d4af37] transition-colors">Special Sunday Mass Service</h3>
                                <p className="text-slate-600 mb-6 line-clamp-3">Join us this coming Sunday for a special mass featuring a visiting choir. The service will begin promptly at 9:00 AM, followed by a community gathering.</p>

                            </div>
                        </div>

                        {/* Blog Card 2 */}
                        <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer border border-slate-100">
                            <div className="h-56 overflow-hidden relative">
                                <img src={churchImg1.src} alt="News 2" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-md text-sm font-bold text-[#1a2a44]">
                                    Apr 10, 2026
                                </div>
                            </div>
                            <div className="p-8">
                                <span className="text-[#d4af37] text-sm font-bold uppercase tracking-wider mb-2 block">Community</span>
                                <h3 className="text-2xl font-bold text-[#1a2a44] mb-4 group-hover:text-[#d4af37] transition-colors">Youth Group Charity Drive</h3>
                                <p className="text-slate-600 mb-6 line-clamp-3">Our youth group is organizing a charity drive to collect clothes and non-perishable food items for those in need. Drop off your donations at the church office.</p>

                            </div>
                        </div>

                        {/* Blog Card 3 */}
                        <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer border border-slate-100">
                            <div className="h-56 overflow-hidden relative">
                                <img src={churchImg.src} alt="News 3" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-md text-sm font-bold text-[#1a2a44]">
                                    Apr 05, 2026
                                </div>
                            </div>
                            <div className="p-8">
                                <span className="text-[#d4af37] text-sm font-bold uppercase tracking-wider mb-2 block">Events</span>
                                <h3 className="text-2xl font-bold text-[#1a2a44] mb-4 group-hover:text-[#d4af37] transition-colors">Upcoming Feast Day Planning</h3>
                                <p className="text-slate-600 mb-6 line-clamp-3">The planning community is organizing a meeting for the upcoming feast day. We welcome all parishioners to join and share their ideas and volunteer.</p>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4) Gallery Preview Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 md:px-12 max-w-7xl">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold text-[#1a2a44] mb-4">Our Gallery</h2>
                            <div className="w-24 h-1.5 bg-[#d4af37] rounded-full"></div>
                        </div>
                        <Link href="/gallery" className="mt-6 md:mt-0 px-8 py-3 bg-[#1a2a44] hover:bg-[#d4af37] text-white font-bold rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center group">
                            View All <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        {[churchImg1.src, churchImg.src, churchImg1.src, churchImg.src].map((src, idx) => (
                            <div
                                key={idx}
                                className="group overflow-hidden rounded-2xl shadow-md relative h-[250px] md:h-[300px] cursor-pointer"
                                onClick={() => setSelectedGalleryImage(src)}
                            >
                                <div className="absolute inset-0 bg-transparent group-hover:bg-black/40 transition-colors duration-500 z-10 flex items-center justify-center">
                                    <span className="opacity-0 group-hover:opacity-100 text-white font-semibold transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0 border border-white/50 px-6 py-2 rounded-full backdrop-blur-sm tracking-wider uppercase text-sm">
                                        View Image
                                    </span>
                                </div>
                                <img
                                    src={src}
                                    alt={`Church Preview ${idx + 1}`}
                                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video Modal Render */}
            {modalOpen && (
                <div
                    className="fixed inset-0 bg-black/95 z-[9999] flex items-center justify-center p-4 backdrop-blur-md"
                    onClick={() => setModalOpen(false)}
                >
                    <div
                        className="w-full max-w-5xl relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="absolute -top-12 right-0 md:-top-12 md:-right-2 text-white/80 hover:text-white transition-all hover:rotate-90 duration-300 p-2 cursor-pointer z-50"
                            onClick={() => setModalOpen(false)}
                            aria-label="Close modal"
                        >
                            <X className="w-8 h-8 md:w-10 md:h-10" />
                        </button>
                        <div className="bg-black rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] aspect-video relative animate-fade-in-up">
                            {videoData.isYouTube ? (
                                <iframe
                                    className="w-full h-full rounded-2xl border-0"
                                    src={videoData.embedUrl}
                                    title="Viriyur Church Video"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            ) : (
                                <video
                                    id="popupVideo"
                                    autoPlay
                                    controls
                                    playsInline
                                    className="w-full h-full object-contain rounded-2xl"
                                >
                                    <source src={videoData.embedUrl} type="video/mp4" />
                                    Your browser does not support the video tag.
                                </video>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Gallery Popup Modal */}
            {selectedGalleryImage && (
                <div
                    className="fixed inset-0 z-[110] bg-black/90 flex flex-col items-center justify-center p-4 backdrop-blur-sm transition-opacity"
                    onClick={() => setSelectedGalleryImage(null)}
                >
                    <button
                        className="absolute top-6 right-6 md:top-10 md:right-10 text-white/80 hover:text-white transition-all hover:rotate-90 duration-300 p-2 cursor-pointer z-[120]"
                        onClick={() => setSelectedGalleryImage(null)}
                        aria-label="Close gallery modal"
                    >
                        <X className="w-8 h-8 md:w-10 md:h-10" />
                    </button>
                    <div
                        className="relative max-w-5xl w-full flex justify-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={selectedGalleryImage}
                            alt="Enlarged gallery view"
                            className="max-h-[85vh] w-auto rounded-lg shadow-2xl object-contain animate-fade-in-up"
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
