"use client";

import { useState, useEffect } from "react";

import slide1 from "../Images/slider/1.png";
import slide2 from "../Images/slider/2.png";
import slide3 from "../Images/slider/3.png";
import slide4 from "../Images/slider/4.png";
import slide5 from "../Images/slider/5.png";
import slide6 from "../Images/slider/6.png";
import slide7 from "../Images/slider/7.png";

// This is where you configure your slider images!
const sliderImages = [
    slide1.src, slide2.src, slide3.src, slide4.src,
    slide5.src, slide6.src, slide7.src
];

export default function HeroSlider() {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Auto-play interval
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
        }, 7000); // changes slide every 7 seconds
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? sliderImages.length - 1 : prev - 1));

    return (
        <div className="relative h-[85vh] bg-black overflow-hidden group">
            {/* The Image Slides */}
            {sliderImages.map((src, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${currentSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"
                        }`}
                    style={{ backgroundImage: `url('${src}')` }}
                />
            ))}

            {/* Dark bottom gradient to make transition down to white content smoother */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent pointer-events-none z-10"></div>

            {/* Left and Right Arrow Navigation */}
            <button
                onClick={prevSlide}
                className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-black/40 hover:bg-[#d4af37] text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-all z-20 opacity-0 group-hover:opacity-100 shadow-xl"
            >
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-black/40 hover:bg-[#d4af37] text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-all z-20 opacity-0 group-hover:opacity-100 shadow-xl"
            >
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5l7 7-7 7" /></svg>
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                {sliderImages.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`w-3 h-3 rounded-full transition-all shadow-md ${currentSlide === idx ? 'bg-[#d4af37] w-10' : 'bg-white/60 hover:bg-white'}`}
                        aria-label={`Go to slide ${idx + 1}`}
                    ></button>
                ))}
            </div>
        </div>
    );
}
