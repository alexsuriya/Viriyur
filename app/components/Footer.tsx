export default function Footer() {
    return (
        <footer className="bg-[#1a2a44] text-slate-300 py-10 text-center text-sm border-t border-slate-700">
            <div className="container mx-auto px-6">
                <p>&copy; {new Date().getFullYear()} Viriyur Church. All rights reserved.</p>
                <div className="flex justify-center gap-4 mt-4">
                    <a href="/about" className="hover:text-white transition-colors">About</a>
                    <a href="/contact" className="hover:text-white transition-colors">Contact</a>
                </div>
            </div>
        </footer>
    );
}
