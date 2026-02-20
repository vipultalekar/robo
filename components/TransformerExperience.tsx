"use client";

import { MotionValue, motion, useTransform } from "framer-motion";
import {
    HERO_CONTENT,
    TRANSFORMATION_CAPTIONS,
    ARRIVAL_CONTENT,
    SEQUENCE_CONFIG,
} from "@/data/transformerData";

interface TransformerExperienceProps {
    scrollYProgress: MotionValue<number>;
}

// ─── Sub-Components ───

function HeroPhase({
    scrollYProgress,
}: {
    scrollYProgress: MotionValue<number>;
}) {
    const opacity = useTransform(scrollYProgress, [0, 0.22, 0.3], [1, 1, 0]);
    const y = useTransform(scrollYProgress, [0, 0.22, 0.3], [0, 0, -20]);
    const tagOpacity = useTransform(
        scrollYProgress,
        [0, 0.02, 0.2, 0.28],
        [1, 1, 1, 0]
    );

    return (
        <motion.div
            className="absolute inset-0 flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-12"
            style={{ opacity }}
        >
            {/* System tag — top left */}
            <motion.div
                className="absolute top-24 left-6 md:left-12"
                style={{ opacity: tagOpacity }}
            >
                <span className="font-heading text-[10px] tracking-[0.4em] text-accent-metal/70">
                    {HERO_CONTENT.systemTag}
                </span>
            </motion.div>

            {/* Title */}
            <motion.div style={{ y }}>
                <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold tracking-wider leading-tight text-text-primary hud-glow whitespace-pre-line overflow-hidden">
                    {HERO_CONTENT.title.split("").map((char, i) => (
                        <motion.span
                            key={i}
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                                duration: 0.8,
                                delay: 0.5 + i * 0.03,
                                ease: [0.16, 1, 0.3, 1]
                            }}
                            className="inline-block"
                        >
                            {char === "\n" ? <br /> : char === " " ? "\u00A0" : char}
                        </motion.span>
                    ))}
                </h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="font-heading text-[10px] md:text-xs tracking-[0.4em] text-text-secondary mt-4 uppercase"
                >
                    {HERO_CONTENT.subtitle}
                </motion.p>
            </motion.div>

            {/* Bottom rule */}
            <motion.div
                className="mt-8 h-[1px] bg-gradient-to-r from-accent-metal/40 via-accent-metal/10 to-transparent"
                style={{ opacity: tagOpacity }}
            />

            {/* Scroll Affordance Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 2.5 }}
                className="absolute bottom-16 right-6 md:right-12 hidden md:flex flex-col items-center gap-4"
                style={{ opacity: tagOpacity }}
            >
                <div className="text-[8px] font-heading tracking-[0.4em] text-text-muted uppercase transform -rotate-90 origin-bottom whitespace-nowrap mb-6">
                    SCROLL TO INITIATE
                </div>
                <div className="w-[1px] h-12 bg-neutral-carbon relative overflow-hidden">
                    <motion.div
                        className="w-full h-1/2 bg-accent-metal absolute top-0"
                        animate={{ y: ["-100%", "200%"] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    />
                </div>
            </motion.div>
        </motion.div>
    );
}

function TransformationPhase({
    scrollYProgress,
}: {
    scrollYProgress: MotionValue<number>;
}) {
    // Frame counter
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, SEQUENCE_CONFIG.totalFrames - 1]);
    const phaseOpacity = useTransform(
        scrollYProgress,
        [0.28, 0.32, 0.72, 0.76],
        [0, 1, 1, 0]
    );

    return (
        <motion.div
            className="absolute inset-0"
            style={{ opacity: phaseOpacity }}
        >
            {/* Frame counter — top right */}
            <div className="absolute top-24 right-6 md:right-12 flex flex-col items-end gap-1">
                <span className="font-heading text-[10px] tracking-[0.3em] text-text-muted">
                    FRAME
                </span>
                <motion.span className="font-heading text-lg md:text-2xl text-text-secondary tabular-nums">
                    {/* We'll use a FrameCounter sub-component for reactivity */}
                    <FrameCounter frameIndex={frameIndex} />
                </motion.span>
                <span className="font-heading text-[10px] tracking-[0.3em] text-text-muted">
                    / {SEQUENCE_CONFIG.totalFrames}
                </span>
            </div>

            {/* Phase indicator — top left */}
            <div className="absolute top-24 left-6 md:left-12 flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-accent-metal rounded-full animate-pulse" />
                <span className="font-heading text-[10px] tracking-[0.4em] text-accent-metal/70 uppercase">
                    TRANSFORMING
                </span>
            </div>

            {/* Floating captions */}
            {TRANSFORMATION_CAPTIONS.map((caption, i) => (
                <CaptionLine
                    key={i}
                    scrollYProgress={scrollYProgress}
                    scrollRange={caption.scrollRange}
                    text={caption.text}
                    position={caption.position}
                    index={i}
                />
            ))}

            {/* Progress bar — bottom */}
            <div className="absolute bottom-8 left-6 right-6 md:left-12 md:right-12">
                <div className="h-[1px] bg-neutral-carbon rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-accent-metal/60 origin-left"
                        style={{
                            scaleX: useTransform(scrollYProgress, [0.3, 0.75], [0, 1]),
                        }}
                    />
                </div>
                <div className="flex justify-between mt-2">
                    <span className="font-heading text-[8px] tracking-[0.3em] text-text-muted">
                        INIT
                    </span>
                    <span className="font-heading text-[8px] tracking-[0.3em] text-text-muted">
                        COMPLETE
                    </span>
                </div>
            </div>
        </motion.div>
    );
}

function FrameCounter({
    frameIndex,
}: {
    frameIndex: MotionValue<number>;
}) {
    const display = useTransform(frameIndex, (v) =>
        String(Math.round(v) + 1).padStart(3, "0")
    );
    return <motion.span>{display}</motion.span>;
}

function CaptionLine({
    scrollYProgress,
    scrollRange,
    text,
    position,
    index,
}: {
    scrollYProgress: MotionValue<number>;
    scrollRange: [number, number];
    text: string;
    position: "left" | "right" | "center";
    index: number;
}) {
    const [start, end] = scrollRange;
    const fadeIn = start;
    const peakStart = start + (end - start) * 0.2;
    const peakEnd = end - (end - start) * 0.2;
    const fadeOut = end;

    const opacity = useTransform(
        scrollYProgress,
        [fadeIn, peakStart, peakEnd, fadeOut],
        [0, 0.8, 0.8, 0]
    );

    const x = useTransform(
        scrollYProgress,
        [fadeIn, peakStart, peakEnd, fadeOut],
        position === "left" ? [-20, 0, 0, -10] : [20, 0, 0, 10]
    );

    const positionClass =
        position === "left"
            ? "left-6 md:left-12"
            : position === "right"
                ? "right-6 md:right-12 text-right"
                : "left-1/2 -translate-x-1/2 text-center";

    // Stagger vertical position
    const topPercent = 40 + index * 6;

    return (
        <motion.div
            className={`absolute ${positionClass}`}
            style={{
                top: `${topPercent}%`,
                opacity,
                x,
            }}
        >
            <span className="font-heading text-[10px] md:text-xs tracking-[0.35em] text-text-secondary/80 uppercase">
                {text}
            </span>
        </motion.div>
    );
}

function ArrivalPhase({
    scrollYProgress,
}: {
    scrollYProgress: MotionValue<number>;
}) {
    const opacity = useTransform(
        scrollYProgress,
        [0.73, 0.8, 0.95, 1],
        [0, 1, 1, 1]
    );
    const y = useTransform(scrollYProgress, [0.73, 0.82], [40, 0]);
    const creditOpacity = useTransform(
        scrollYProgress,
        [0.82, 0.88],
        [0, 1]
    );
    const ctaOpacity = useTransform(
        scrollYProgress,
        [0.88, 0.94],
        [0, 1]
    );

    return (
        <motion.div
            className="absolute inset-0 flex flex-col justify-center items-center text-center px-6"
            style={{ opacity }}
        >
            <motion.h2
                className="font-heading text-3xl md:text-5xl lg:text-7xl font-bold tracking-wider leading-tight text-text-primary hud-glow whitespace-pre-line"
                style={{ y }}
            >
                {ARRIVAL_CONTENT.statement}
            </motion.h2>

            <motion.p
                className="font-heading text-[10px] md:text-xs tracking-[0.5em] text-text-secondary mt-6"
                style={{ opacity: creditOpacity }}
            >
                {ARRIVAL_CONTENT.credit}
            </motion.p>

            <motion.a
                href={ARRIVAL_CONTENT.cta.href}
                className="mt-10 font-heading text-[10px] tracking-[0.4em] text-accent-metal border border-accent-metal/30 px-8 py-3 hover:bg-accent-metal/10 transition-all duration-500 pointer-events-auto uppercase corner-brackets interactive"
                style={{ opacity: ctaOpacity }}
            >
                {ARRIVAL_CONTENT.cta.label}
            </motion.a>
        </motion.div>
    );
}

// ─── Main HUD Component ───

export default function TransformerExperience({
    scrollYProgress,
}: TransformerExperienceProps) {
    return (
        <div className="absolute inset-0 z-10 pointer-events-none scanlines">
            {/* Gradient vignette overlay */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(11,11,11,0.6)_100%)]" />

            {/* Phase content */}
            <HeroPhase scrollYProgress={scrollYProgress} />
            <TransformationPhase scrollYProgress={scrollYProgress} />
            <ArrivalPhase scrollYProgress={scrollYProgress} />

            {/* Screen reader accessible summary */}
            <div className="sr-only" role="region" aria-label="Transformation sequence description">
                <p>
                    A cinematic scroll-driven sequence showing a mechanical truck
                    transforming into a humanoid robot across 240 frames. Scroll to
                    control the transformation speed and direction.
                </p>
            </div>
        </div>
    );
}
