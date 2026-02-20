"use client";

import { motion } from "framer-motion";
import { GALLERY_IMAGES } from "@/data/transformerData";

export default function GallerySection() {
    return (
        <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-base-dark relative">
            <div className="max-w-6xl mx-auto">
                <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.6 }}
                    className="font-heading text-[10px] tracking-[0.5em] text-text-muted mb-16 uppercase text-center"
                >
                    ASSET LOGS
                </motion.h3>

                {/* Stills Gallery Grid */}
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-20">
                    {GALLERY_IMAGES.map((img, i) => (
                        <motion.div
                            key={img.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 0.8, delay: i * 0.2, ease: "easeOut" }}
                            className="group relative cursor-pointer interactive"
                        >
                            <div className="corner-brackets border border-neutral-carbon/30 overflow-hidden relative aspect-video bg-[#050505]">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={img.src}
                                    alt={img.title}
                                    className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-base-dark/90 via-transparent to-transparent opacity-80" />
                                <div className="absolute bottom-6 left-6">
                                    <h4 className="font-heading text-lg tracking-widest text-text-primary group-hover:text-accent-metal transition-colors">
                                        {img.title}
                                    </h4>
                                    <p className="font-heading text-[9px] tracking-[0.3em] text-text-muted mt-2">
                                        {img.subtitle}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Video Block Component inline */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.8 }}
                    className="w-full relative group interactive"
                >
                    <div className="absolute -inset-1 bg-gradient-to-r from-accent-metal/20 via-transparent to-accent-metal/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                    <div className="corner-brackets border border-neutral-carbon/30 relative bg-[#000] p-1">
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-auto aspect-video object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 saturate-[0.8] group-hover:saturate-100"
                            src="/videos/sequence.mp4"
                        />
                        <div className="absolute top-6 left-6 flex items-center gap-3">
                            <div className="animate-pulse w-2 h-2 bg-accent-metal rounded-full" />
                            <span className="font-heading text-[10px] tracking-[0.4em] text-text-primary mix-blend-difference">
                                LIVE SEQUENCE FEED
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
