"use client";
import Link from "next/link";

export default function PillMenu() {
    return (
        // Centramos el menú en la parte superior y lo fijamos sobre el resto del contenido
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 mb-10">

            {/* El diseño de la 'píldora' con fondo semi-transparente y desenfoque */}
            <nav className="flex items-center gap-8 px-6 py-2.5 bg-white/70 backdrop-blur-md border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full">

                <Link href="/" className="text-sm font-medium text-gray-500 hover:text-black transition-colors">
                    Home
                </Link>
                <Link href="/blog" className="text-sm font-medium text-gray-500 hover:text-black transition-colors">
                    Blog
                </Link>
                <Link href="/about" className="text-sm font-medium text-gray-500 hover:text-black transition-colors">
                    About
                </Link>

            </nav>

        </div>
    );
}