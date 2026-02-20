"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";
import { SEQUENCE_CONFIG } from "@/data/transformerData";

interface TransformerScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames?: number;
    imageFolderPath?: string;
}

export default function TransformerScrollCanvas({
    scrollYProgress,
    totalFrames = SEQUENCE_CONFIG.totalFrames,
    imageFolderPath = SEQUENCE_CONFIG.folder,
}: TransformerScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const [loadedPercent, setLoadedPercent] = useState(0);
    const loadedCountRef = useRef(0);
    const currentFrameRef = useRef(0);
    const rafRef = useRef<number | null>(null);
    const isDrawingRef = useRef(false);

    // Build image path for a given frame index (0-based)
    const getImagePath = useCallback(
        (index: number) => {
            const frameNum = String(index + 1).padStart(3, "0");
            return `${imageFolderPath}/${SEQUENCE_CONFIG.filePrefix}${frameNum}${SEQUENCE_CONFIG.fileExtension}`;
        },
        [imageFolderPath]
    );

    // Draw a frame on canvas with "object-fit: cover" logic, centered
    const drawFrame = useCallback((img: HTMLImageElement) => {
        const canvas = canvasRef.current;
        if (!canvas || !img.complete || img.naturalWidth === 0) return;

        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        const displayW = canvas.clientWidth;
        const displayH = canvas.clientHeight;

        // Only resize canvas buffer if needed
        if (canvas.width !== displayW * dpr || canvas.height !== displayH * dpr) {
            canvas.width = displayW * dpr;
            canvas.height = displayH * dpr;
            ctx.scale(dpr, dpr);
        }

        // Clear
        ctx.fillStyle = "#0b0b0b";
        ctx.fillRect(0, 0, displayW, displayH);

        // Object-fit: contain — keep entire frame visible, centered
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const canvasRatio = displayW / displayH;

        let drawW: number, drawH: number, offsetX: number, offsetY: number;

        if (imgRatio > canvasRatio) {
            // Image is wider — fit to width
            drawW = displayW;
            drawH = displayW / imgRatio;
            offsetX = 0;
            offsetY = (displayH - drawH) / 2;
        } else {
            // Image is taller — fit to height
            drawH = displayH;
            drawW = displayH * imgRatio;
            offsetX = (displayW - drawW) / 2;
            offsetY = 0;
        }

        ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    }, []);

    // Preload all frames
    useEffect(() => {
        const images: HTMLImageElement[] = [];

        // Preload in batches to avoid blocking
        const BATCH_SIZE = 20;
        let batchIndex = 0;
        let localLoadedCount = 0;

        const loadBatch = () => {
            const start = batchIndex * BATCH_SIZE;
            const end = Math.min(start + BATCH_SIZE, totalFrames);

            for (let i = start; i < end; i++) {
                const img = new Image();
                img.src = getImagePath(i);
                img.onload = () => {
                    localLoadedCount++;
                    const percent = Math.floor((localLoadedCount / totalFrames) * 100);
                    // Avoid excessive re-renders by updating only when needed, or just let React batch it.
                    setLoadedPercent((prev) => (percent > prev ? percent : prev));

                    // Draw the first frame once it's loaded
                    if (i === 0 && canvasRef.current) {
                        drawFrame(img);
                    }
                };
                images[i] = img;
            }

            batchIndex++;
            if (end < totalFrames) {
                requestAnimationFrame(loadBatch);
            }
        };

        loadBatch();
        imagesRef.current = images;

        return () => {
            imagesRef.current = [];
        };
    }, [totalFrames, getImagePath, drawFrame]);

    // Handle canvas resize
    useEffect(() => {
        const handleResize = () => {
            const img = imagesRef.current[currentFrameRef.current];
            if (img && img.complete) {
                drawFrame(img);
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [drawFrame]);

    // Scroll-driven frame rendering
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const frameIndex = Math.min(
            Math.floor(latest * (totalFrames - 1)),
            totalFrames - 1
        );

        if (frameIndex === currentFrameRef.current) return;
        currentFrameRef.current = frameIndex;

        // Use rAF to batch draws
        if (!isDrawingRef.current) {
            isDrawingRef.current = true;
            rafRef.current = requestAnimationFrame(() => {
                const img = imagesRef.current[currentFrameRef.current];
                if (img && img.complete) {
                    drawFrame(img);
                }
                isDrawingRef.current = false;
            });
        }
    });

    return (
        <>
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="absolute inset-0 w-full h-full"
                style={{ display: "block" }}
            />
            {loadedPercent < 100 && (
                <div className="absolute bottom-6 left-6 flex flex-col gap-2 z-20 pointer-events-none">
                    <div className="font-heading text-[9px] tracking-[0.4em] text-accent-metal uppercase flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent-metal rounded-full animate-pulse" />
                        BUFFERING SEQUENCE: {loadedPercent}%
                    </div>
                    <div className="w-32 h-[1px] bg-neutral-carbon overflow-hidden">
                        <div
                            className="h-full bg-accent-metal transition-all duration-300"
                            style={{ width: `${loadedPercent}%` }}
                        />
                    </div>
                </div>
            )}
        </>
    );
}
