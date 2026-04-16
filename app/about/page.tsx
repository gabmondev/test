"use client";

import Link from "next/link";

export default function About() {
    return (
        <div className="w-1/2 justify-center items-center border-radius-lg border-2 border-gray-200 m-10">
            <h1 className="text-2xl font-bold">About</h1>
            <p className="text-gray-500">About</p>
            <Link href="/">Home</Link>
        </div>
    );
}   