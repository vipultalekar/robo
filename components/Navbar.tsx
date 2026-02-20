"use client";

import { motion, useMotionValueEvent, MotionValue } from "framer-motion";
import { useState } from "react";

interface NavbarProps {
    scrollYProgress?: MotionValue<number>;
}

export default function Navbar({ scrollYProgress }: NavbarProps) {
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollYProgress ?? null!, "change", (latest) => {
        setScrolled(latest > 0.02);
    });

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4 transition-all duration-700 ${scrolled ? "glass" : "bg-transparent"
                }`}
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
        >
            {/* Left — Mark */}
            <div className="flex items-center gap-3 group interactive cursor-pointer">
                <div className="w-2 h-2 bg-accent-metal rounded-full transition-transform duration-500 group-hover:scale-150 animate-pulse" />
                <span className="font-heading text-[11px] tracking-[0.3em] text-text-secondary uppercase group-hover:text-text-primary transition-colors duration-500">
                    CTS
                </span>
            </div>

            {/* Right — CTA */}
            <a
                href="#portfolio"
                className="font-heading text-[10px] tracking-[0.35em] text-text-secondary hover:text-accent-metal transition-colors duration-500 uppercase pointer-events-auto interactive"
            >
                INQUIRE
            </a>

            {/* Global Scroll Progress Bar */}
            {scrollYProgress && (
                <motion.div
                    className="absolute bottom-0 left-0 h-[1px] bg-accent-metal origin-left"
                    style={{ scaleX: scrollYProgress, width: "100%" }}
                />
            )}
        </motion.nav>
    );
}
