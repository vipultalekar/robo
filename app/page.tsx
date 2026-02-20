"use client";

import { useRef } from "react";
import { useScroll, motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import TransformerScrollCanvas from "@/components/TransformerScrollCanvas";
import TransformerExperience from "@/components/TransformerExperience";
import LoreSection from "@/components/LoreSection";
import GallerySection from "@/components/GallerySection";
import { SPECS_DATA, FEATURES_DATA } from "@/data/transformerData";

export default function Home() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <main className="bg-base-dark min-h-screen">
            <Navbar scrollYProgress={scrollYProgress} />

            {/* ───── Scroll Sequence (500vh) ───── */}
            <section ref={containerRef} className="h-[500vh] relative">
                <div className="sticky top-0 h-screen w-full overflow-hidden">
                    {/* Canvas layer — z-0 */}
                    <TransformerScrollCanvas
                        scrollYProgress={scrollYProgress}
                    />

                    {/* HUD overlay — z-10 */}
                    <TransformerExperience scrollYProgress={scrollYProgress} />
                </div>
            </section>

            {/* ───── Post-Sequence Content ───── */}
            <div className="relative z-20 bg-base-dark">
                {/* Specs Grid */}
                <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
                    <div className="max-w-6xl mx-auto">
                        <motion.h3
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 0.6 }}
                            className="font-heading text-[10px] tracking-[0.5em] text-text-muted mb-12 uppercase"
                        >
                            TECHNICAL SPECIFICATIONS
                        </motion.h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                            {SPECS_DATA.map((spec, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-10%" }}
                                    transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                    className="corner-brackets p-4 border border-neutral-carbon/30 hover:border-accent-metal/50 transition-colors duration-500 interactive"
                                >
                                    <p className="font-heading text-[9px] tracking-[0.3em] text-text-muted mb-2">
                                        {spec.label}
                                    </p>
                                    <p className="font-heading text-2xl md:text-3xl text-text-primary">
                                        {spec.value}
                                        {spec.unit && (
                                            <span className="text-xs text-accent-metal/60 ml-1">
                                                {spec.unit}
                                            </span>
                                        )}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Divider */}
                <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24">
                    <div className="h-[1px] bg-gradient-to-r from-transparent via-neutral-carbon/50 to-transparent" />
                </div>

                {/* Features / Case Study */}
                <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
                    <div className="max-w-6xl mx-auto">
                        <motion.h3
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 0.6 }}
                            className="font-heading text-[10px] tracking-[0.5em] text-text-muted mb-16 uppercase"
                        >
                            PROCESS & TECHNIQUE
                        </motion.h3>
                        <div className="grid md:grid-cols-3 gap-12 md:gap-16">
                            {FEATURES_DATA.map((feature, i) => (
                                <motion.div
                                    key={feature.id}
                                    initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
                                    whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                                    viewport={{ once: true, margin: "-10%" }}
                                    transition={{ duration: 0.8, delay: i * 0.2, ease: "easeOut" }}
                                    className="group interactive"
                                >
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-1 h-1 bg-accent-metal rounded-full group-hover:scale-[3] transition-transform duration-500 ease-out" />
                                        <h4 className="font-heading text-xs tracking-[0.3em] text-text-primary group-hover:text-accent-metal transition-colors duration-500">
                                            {feature.title}
                                        </h4>
                                    </div>
                                    <p className="font-body text-sm md:text-base text-text-secondary leading-relaxed tracking-wide group-hover:text-text-primary transition-colors duration-500">
                                        {feature.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <LoreSection />

                <GallerySection />

                {/* Divider */}
                <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24">
                    <div className="h-[1px] bg-gradient-to-r from-transparent via-neutral-carbon/50 to-transparent" />
                </div>

                {/* Footer */}
                <footer id="portfolio" className="py-20 md:py-28 px-6 md:px-12 lg:px-24">
                    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                        <div>
                            <h4 className="font-heading text-lg md:text-xl tracking-wider text-text-primary mb-2">
                                CINEMATIC TRANSFORMER
                            </h4>
                            <p className="font-heading text-[10px] tracking-[0.4em] text-text-muted">
                                SCROLL-DRIVEN SEQUENCE SHOWCASE
                            </p>
                        </div>
                        <div className="flex flex-col items-start md:items-end gap-3">
                            <a
                                href="mailto:hello@studio.com"
                                className="font-heading text-[10px] tracking-[0.35em] text-text-secondary hover:text-accent-metal transition-colors duration-500"
                            >
                                HELLO@STUDIO.COM
                            </a>
                            <p className="font-heading text-[9px] tracking-[0.3em] text-text-muted">
                                © 2026 — ALL RIGHTS RESERVED
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </main>
    );
}
