"use client";

import { Dock, DockIcon } from "@/components/ui/dock";
import { Home, FileText, User } from "lucide-react";
import Link from "next/link";

export default function NavBar2() {
    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
            <Dock direction="middle">
                <DockIcon>
                    <Link href="/" aria-label="Home" className="p-2">
                        <Home className="w-6 h-6 text-gray-700 hover:text-black transition-colors" />
                    </Link>
                </DockIcon>
                <DockIcon>
                    <Link href="/blog" aria-label="Blog" className="p-2">
                        <FileText className="w-6 h-6 text-gray-700 hover:text-black transition-colors" />
                    </Link>
                </DockIcon>
                <DockIcon>
                    <Link href="/about" aria-label="About" className="p-2">
                        <User className="w-6 h-6 text-gray-700 hover:text-black transition-colors" />
                    </Link>
                </DockIcon>
            </Dock>
        </div>
    );
}