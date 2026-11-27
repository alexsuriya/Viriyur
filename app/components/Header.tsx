"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About Viriyur", path: "/about" },
        { name: "History", path: "/history" },
        { name: "Gallery", path: "/gallery" },
        { name: "Contact", path: "/contact" }
    ];

    return (
        <nav className="sticky top-0 left-0 w-full bg-[#1a2a44] text-white z-[100] shadow-xl">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" onClick={() => setIsOpen(false)} className="text-3xl font-serif font-bold tracking-wider cursor-pointer">
                    VIRIYUR
                </Link>
                <div className="hidden md:flex gap-8 font-semibold text-sm tracking-wider uppercase items-center">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.path;
                        return (
                            <Link 
                                key={link.name} 
                                href={link.path} 
                                className={`transition-colors ${isActive ? "text-[#d4af37] border-b-2 border-[#d4af37] pb-1" : "hover:text-[#d4af37] pb-1 border-b-2 border-transparent"}`}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </div>
                <div className="md:hidden">
                    <button
                        type="button"
                        onClick={() => setIsOpen((open) => !open)}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-white hover:text-[#d4af37] focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                    </button>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden border-t border-white/10 bg-[#1a2a44] shadow-xl">
                    <div className="container mx-auto px-6 py-4 flex flex-col gap-2 font-semibold text-sm tracking-wider uppercase">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.path;
                            return (
                                <Link
                                    key={link.name}
                                    href={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`rounded-md px-3 py-3 transition-colors ${isActive ? "bg-white/10 text-[#d4af37]" : "hover:bg-white/10 hover:text-[#d4af37]"}`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}
        </nav>
    );
}
