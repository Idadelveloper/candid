import React from "react";
import Navbar from "./Navbar"; // assuming you already have it

export default function LayoutWithBackground({children,}: { children: React.ReactNode; }) {
    return (
        <div className="relative min-h-screen bg-gray-50 overflow-hidden">
            {/* Background Circles */}
            <img
                src="/images/bg-bottom-left.svg"
                alt="decorative circle"
                className="absolute -bottom-50 -left-25 w-1/3 scale-70"
            />
            <img
                src="/images/bg-bottom-right.svg"
                alt="decorative circle"
                className="absolute bottom-0 right-0 w-1/3"
            />

            {/* Navbar */}
            <Navbar />

            {/* Page Content */}
            <main className="relative z-10 px-6 py-10">{children}</main>
        </div>
    );
}
