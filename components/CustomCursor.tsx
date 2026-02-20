"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [isTouchDevice, setIsTouchDevice] = useState(false);

    useEffect(() => {
        // Detect touch logic
        const touchScreen = "ontouchstart" in window || navigator.maxTouchPoints > 0;
        if (touchScreen || window.innerWidth < 768) {
            setIsTouchDevice(true);
            return;
        }
        const updatePosition = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY });
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (
                target.tagName.toLowerCase() === "a" ||
                target.tagName.toLowerCase() === "button" ||
                target.closest("a") ||
                target.closest("button") ||
                target.classList.contains("interactive")
            ) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        const handleMouseLeave = () => {
            setIsVisible(false);
        };

        window.addEventListener("mousemove", updatePosition);
        window.addEventListener("mouseover", handleMouseOver);
        window.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            window.removeEventListener("mousemove", updatePosition);
            window.removeEventListener("mouseover", handleMouseOver);
            window.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [isVisible]);

    if (typeof window === "undefined" || isTouchDevice) return null;

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 w-3 h-3 bg-accent-metal rounded-full pointer-events-none z-[100] mix-blend-screen"
                animate={{
                    x: position.x - 6,
                    y: position.y - 6,
                    scale: isHovering ? 0 : 1,
                    opacity: isVisible ? 1 : 0,
                }}
                transition={{
                    type: "spring",
                    stiffness: 800,
                    damping: 40,
                    mass: 0.1,
                }}
            />
            <motion.div
                className="fixed top-0 left-0 w-10 h-10 border border-accent-metal/50 rounded-full pointer-events-none z-[99]"
                animate={{
                    x: position.x - 20,
                    y: position.y - 20,
                    scale: isHovering ? 1.5 : 1,
                    opacity: isVisible ? (isHovering ? 0.8 : 0.4) : 0,
                    backgroundColor: isHovering ? "rgba(183, 28, 28, 0.1)" : "transparent",
                }}
                transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 30,
                    mass: 0.2,
                }}
            />
        </>
    );
}
