const navLinks = [
    {
        id: 1,
        name: "Projects",
        type: "projects",
    },
    {
        id: 3,
        name: "Contact",
        type: "contact",
    },
    {
        id: 4,
        name: "Resume",
        type: "resume",
    },
    {
        id: 5,
        name: "GitHub",
        type: "github",
    },
];

const navIcons = [
    {
        id: "wifi",
        img: "/files/icons/wifi.webp",
    },
    {
        id: "battery",
        img: "/files/icons/battery2.png",
    },
    {
        id: "power_off",
        img: "/files/icons/power.png"
    },
];

const dockApps = [
    {
        id: "projects",
        name: "Portfolio", // was "Finder"
        icon: "folder.png",
        canOpen: true,
        scale: 0.95,
    },
    {
        id: "terminal",
        name: "whoami", // was "Terminal"
        icon: "terminal.png",
        canOpen: true,
        scale: 0.95,
    },
    {
        id: "contact",
        name: "Contact", // or "Get in touch"
        icon: "email.png",
        canOpen: true,
        scale: 1.1
    },
    {
        id: "blogs",
        name: "Blogs",
        icon: "icone-blog-et-blogger-bleu.png",
        canOpen: true,
        scale: 0.75
    },
    {
        id: "trash",
        name: "Archive", // was "Trash"
        icon: "bin.png",
        canOpen: false,
        scale: 1.03
    },
];

const linkedInWidgetId = '15379ab7-3a66-4053-a303-469240c62d27';

export {
    navLinks,
    navIcons,
    dockApps,
    linkedInWidgetId,
};

const INITIAL_Z_INDEX = 1000;

const markdownLinks = [
    // Add your GitHub README links here
    // { title: "Dargem", url: "https://github.com/tristan-vane/dargem/blob/main/README.md" }
    { title: "GeminiAPI", url: "https://github.com/dargem/copilot-gemini-wrapper/blob/main/README.md" },
    { title: "You're Absolutely Right", url: "https://github.com/dargem/you-re-absolutely-right/blob/main/README.md" },
    { title: "SIMD RNG", url: "https://github.com/dargem/Xoroshiro64StarSIMD/blob/main/README.md" },
    { title: "Semantic Launcher", url: "https://github.com/dargem/semantic-launcher/blob/main/README.md" },
    { title: "TUI Art", url: "https://github.com/dargem/TUI-Art/blob/main/README.md" }
];

// Projects in display order: desktop folders, the Projects window and the phone's Projects folder.
// `title` must match the folder name (the markdown file name, or the title in markdownLinks).
// Projects missing from this list are shown after these, alphabetically.
const projectDetails = [
    {
        title: "Semantic Launcher",
        description: "Hunch, a Wayland app launcher for Linux. Combines fuzzy name matching, keyword matching and semantic vector search from a local embedding model, and learns from what you launch.",
        tags: ["C++", "QML", "llama.cpp"],
    },
    {
        title: "TUI Art",
        description: "A work in progress terminal graphics renderer for ASCII art, built on a heavily templated entity component system with SIMD vectorised queries.",
        tags: ["C++23", "ECS", "SIMD"],
    },
    {
        title: "SIMD RNG",
        description: "Header-only SIMD implementation of the xoroshiro64* random number generator. Around 7x faster than the scalar version and over 20x faster than std::mt19937.",
        tags: ["C++20", "SIMD"],
    },
    {
        title: "VRSim",
        description: "Combat simulator for the mobile game Vikings Rise, running around a million rounds of combat a second, with a web hosted version that had real users.",
        tags: ["Java", "C++"],
    },
    {
        title: "BAR",
        description: "Widgets (client side mods) for the open source RTS Beyond All Reason, including a joke one that makes the robotic ducks quack.",
        tags: ["Lua"],
    },
    {
        title: "Tree ASCII Art",
        description: "The Java prototype for TUI Art: a procedurally generated ASCII tree, rasterised with Bresenham's line algorithm and scan line filling.",
        tags: ["Java", "Graphics"],
    },
    {
        title: "GeminiAPI",
        description: "A key-rotating wrapper around Gemini's API that plugs into GitHub Copilot as a custom endpoint, tracking rate limits across keys.",
        tags: ["Python"],
    },
    {
        title: "You're Absolutely Right",
        description: "A Discord bot that affirms your brilliant ideas, in text or out loud in voice chat with local or ElevenLabs text to speech.",
        tags: ["Python", "Discord"],
    },
];

const WINDOW_CONFIG = {
    projects: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    blogs: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    terminal: { isOpen: true, zIndex: INITIAL_Z_INDEX, data: null },
    github: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG, markdownLinks, projectDetails };