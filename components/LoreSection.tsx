"use client";

import { motion } from "framer-motion";
import { LORE_DATA } from "@/data/transformerData";

export default function LoreSection() {
    return (
        <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-base-dark relative overflow-hidden">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
                {/* Left Side: Text Details */}
                <div className="lg:w-1/2 flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h3 className="font-heading text-2xl md:text-4xl lg:text-5xl tracking-widest text-text-primary mb-6 hud-glow uppercase">
                            {LORE_DATA.header}
                        </h3>
                        <p className="font-body text-base md:text-lg text-text-secondary leading-relaxed tracking-wide mb-10">
                            {LORE_DATA.description}
                        </p>
                    </motion.div>
                </div>

                {/* Right Side: Visual Data Logs */}
                <div className="lg:w-1/2">
                    <div className="corner-brackets p-8 md:p-12 border border-neutral-carbon/40 bg-[#00000080] backdrop-blur-md">
                        <motion.h4
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="font-heading text-[10px] tracking-[0.5em] text-accent-metal mb-8 uppercase"
                        >
                            SYSTEM DIAGNOSTICS LOG
                        </motion.h4>

                        <div className="flex flex-col gap-6">
                            {LORE_DATA.stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-10%" }}
                                    transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
                                    className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-carbon/30 pb-4 interactive group"
                                >
                                    <span className="font-heading text-xs tracking-[0.3em] text-text-secondary group-hover:text-text-primary transition-colors duration-300">
                                        {stat.label}
                                    </span>
                                    <span className="font-heading text-sm md:text-base tracking-[0.2em] text-text-primary mt-2 md:mt-0 group-hover:text-accent-metal transition-colors duration-300">
                                        {stat.value}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Background design elements */}
            <div className="absolute top-1/2 left-0 w-1/3 h-[1px] bg-gradient-to-r from-accent-metal/10 to-transparent -translate-y-1/2 pointer-events-none" />
        </section>
    );
}
