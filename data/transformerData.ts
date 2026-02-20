// ─── Transformer Data ───
// HUD copy lines, specs, and phase definitions for the scroll-driven experience.

export const SEQUENCE_CONFIG = {
    totalFrames: 240,
    folder: "/images/transformer-sequence",
    filePrefix: "ezgif-frame-",
    fileExtension: ".jpg",
    scrollLength: "500vh",
} as const;

// ─── HUD PHASE DEFINITIONS ───

export interface HudPhase {
    id: string;
    scrollRange: [number, number]; // [start, end] as 0–1
    label: string;
}

export const HUD_PHASES: HudPhase[] = [
    { id: "presence", scrollRange: [0, 0.3], label: "PRESENCE" },
    { id: "transformation", scrollRange: [0.3, 0.75], label: "TRANSFORMATION" },
    { id: "arrival", scrollRange: [0.75, 1], label: "ARRIVAL" },
];

// ─── HERO SECTION (0–30%) ───

export const HERO_CONTENT = {
    title: "TRANSFORMATION\nSEQUENCE",
    subtitle: "FRAME-BY-FRAME CINEMATIC DIRECTION",
    systemTag: "SYS://INIT",
};

// ─── TRANSFORMATION HUD CAPTIONS (30–75%) ───

export interface HudCaption {
    scrollRange: [number, number];
    text: string;
    position: "left" | "right" | "center";
}

export const TRANSFORMATION_CAPTIONS: HudCaption[] = [
    { scrollRange: [0.30, 0.38], text: "SYSTEM: SHIFTING", position: "left" },
    { scrollRange: [0.35, 0.43], text: "CORE ENGAGED", position: "right" },
    { scrollRange: [0.42, 0.50], text: "RECONFIGURING", position: "left" },
    { scrollRange: [0.48, 0.56], text: "STRUCTURAL SHIFT", position: "right" },
    { scrollRange: [0.54, 0.62], text: "LIMBS DEPLOYING", position: "left" },
    { scrollRange: [0.60, 0.68], text: "TORSO LOCKED", position: "right" },
    { scrollRange: [0.66, 0.75], text: "FINAL ASSEMBLY", position: "left" },
];

// ─── ARRIVAL SECTION (75–100%) ───

export const ARRIVAL_CONTENT = {
    statement: "CINEMATIC\nTRANSFORMATION",
    credit: "DIRECTED BY STUDIO",
    cta: {
        label: "VIEW PORTFOLIO",
        href: "#portfolio",
    },
};

// ─── SPECS GRID DATA ───

export interface SpecItem {
    label: string;
    value: string;
    unit?: string;
}

export const SPECS_DATA: SpecItem[] = [
    { label: "TOTAL FRAMES", value: "240", unit: "f" },
    { label: "RESOLUTION", value: "1080", unit: "p" },
    { label: "SEQUENCE", value: "4.0", unit: "s" },
    { label: "PHASES", value: "3", unit: "φ" },
    { label: "SCROLL DEPTH", value: "500", unit: "vh" },
    { label: "DPI SCALE", value: "2x", unit: "" },
];

// ─── FEATURES / CASE STUDY ───

export interface Feature {
    id: string;
    title: string;
    description: string;
}

export const FEATURES_DATA: Feature[] = [
    {
        id: "scroll-driven",
        title: "SCROLL-DRIVEN CINEMA",
        description:
            "Every pixel of scroll maps to a precise frame. The user controls the pace of transformation, creating an intimate, cinematic experience that responds to intent.",
    },
    {
        id: "high-dpi",
        title: "HIGH-DPI RENDERING",
        description:
            "Canvas rendering scales to the device pixel ratio, ensuring razor-sharp frames on Retina and 4K displays without compression artifacts.",
    },
    {
        id: "hud-overlay",
        title: "MINIMAL HUD OVERLAY",
        description:
            "System-status typography and diagnostic captions appear and vanish in sync with scroll progress — never obstructing the subject.",
    },
];

// ─── GALLERY DATA ───
export const GALLERY_IMAGES = [
    { id: "alt-mode", src: "/images/gallery/truck.png", title: "ALT MODE", subtitle: "Freightliner FL86" },
    { id: "robot-mode", src: "/images/gallery/robot.png", title: "ROBOT MODE", subtitle: "Full Transformation Complete" }
];

// ─── LORE / BEHIND THE SCENES ───
export const LORE_DATA = {
    header: "ORIGIN PROTOCOL",
    description: "A meticulously crafted 240-frame sequence engineered to balance massive mechanical weight with fluid physics. The cinematic pipeline combines deep lighting and high-latency environmental occlusion to deliver the sensation of absolute scale. Designed not just to be viewed, but to be controlled frame by frame through immersive interaction.",
    stats: [
        { label: "ARMOR PLATING", value: "TUNGSTEN TITANIUM ALLOY" },
        { label: "CORE OUTPUT", value: "3.2 TERAWATTS" },
        { label: "CONVERSION TIME", value: "4.0 SECONDS" },
        { label: "ENGINE TYPE", value: "FLUX-VECTOR DRIVES" }
    ]
};

