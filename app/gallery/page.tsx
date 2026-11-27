"use client";

import { useState } from "react";
import churchImg from "../Images/church.jpg";
import churchImg1 from "../Images/church-1.jpg";

export default function GalleryPage() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const images = [churchImg.src, churchImg1.src, churchImg.src, churchImg1.src, churchImg.src, churchImg1.src];

    return (
        <section className="py-24 bg-slate-50 min-h-[80vh] flex flex-col">
            <div className="container mx-auto px-6 md:px-12 max-w-7xl flex-grow">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#1a2a44] mb-4">Gallery</h2>
                    <div className="w-24 h-1.5 bg-[#d4af37] mx-auto rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {images.map((src, idx) => (
                        <div
                            key={idx}
                            className="group overflow-hidden rounded-2xl shadow-lg relative h-[350px] cursor-pointer"
                            onClick={() => setSelectedImage(src)}
                        >
                            <div className="absolute inset-0 bg-transparent group-hover:bg-black/40 transition-colors duration-500 z-10 flex items-center justify-center">
                                <span className="opacity-0 group-hover:opacity-100 text-white font-semibold transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0 border border-white/50 px-6 py-2 rounded-full backdrop-blur-sm tracking-wider uppercase text-sm">
                                    View Image
                                </span>
                            </div>
                            <img
                                src={src}
                                alt={`Church View ${idx + 1}`}
                                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Popup Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[110] bg-black/90 flex flex-col items-center justify-center p-4 backdrop-blur-sm transition-opacity"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        className="absolute top-6 right-6 md:top-10 md:right-10 text-white/70 hover:text-white transition-colors z-[120]"
                        onClick={() => setSelectedImage(null)}
                    >
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                    <div
                        className="relative max-w-5xl w-full flex justify-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={selectedImage}
                            alt="Enlarged gallery view"
                            className="max-h-[85vh] w-auto rounded-lg shadow-2xl object-contain animate-fade-in-up"
                        />
                    </div>
                </div>
            )}
        </section>
    );
}
