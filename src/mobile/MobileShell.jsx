import { useCallback, useEffect, useRef, useState } from "react";
import dayjs from "dayjs";
import { FileText } from "lucide-react";

import useWindowStore, { markdownWindowsList } from "#store/window.js";
import { Terminal } from "#windows/Terminal.jsx";
import { Resume } from "#windows/Resume.jsx";
import { Contact } from "#windows/Contact.jsx";
import { Blogs } from "#windows/Blog.jsx";
import { Github } from "#windows/Github.jsx";
import MarkdownWindowContent from "#windows/MarkdownWindow.jsx";

const LINKEDIN_URL = "https://linkedin.com/in/tristan-dyson";

// Every screen that can open full-screen. Keys match the desktop window keys so the
// window store (and window-specific CSS like #terminal) still apply.
const APPS = {
    terminal: {
        name: "Terminal",
        icon: "/files/icons/terminal.png",
        fill: true,
        dark: true,
        render: () => <Terminal mobile />,
    },
    resume: {
        name: "Resume",
        Icon: FileText,
        render: () => <Resume pageWidth={Math.min(window.innerWidth, 820)} />,
    },
    contact: {
        name: "Contact",
        icon: "/files/icons/email.png",
        render: () => <Contact />,
    },
    blogs: {
        name: "Blogs",
        icon: "/files/icons/icone-blog-et-blogger-bleu.png",
        render: () => <Blogs />,
    },
    github: {
        name: "GitHub",
        icon: "/files/images/github.png",
        fill: true,
        render: () => <Github />,
    },
};

markdownWindowsList.forEach(({ key, title, content, url }) => {
    APPS[key] = {
        name: title,
        icon: "/files/icons/folder.png",
        render: () => <MarkdownWindowContent title={title} content={content} url={url} windowKey={key} />,
    };
});

const LINKEDIN = { name: "LinkedIn", icon: "/files/images/linkedin.png", fill: true, href: LINKEDIN_URL };

const HOME = { app: null, folder: false };
const readNav = (state) => state?.mobileNav ?? HOME;

const useClock = () => {
    const [now, setNow] = useState(() => dayjs());

    useEffect(() => {
        const id = setInterval(() => setNow(dayjs()), 10_000);
        return () => clearInterval(id);
    }, []);

    return now;
};

const StatusBar = ({ time, dark }) => (
    <div className={`mobile-status-bar ${dark ? "text-white" : "text-gray-900"}`}>
        <time>{time.format("h:mm")}</time>
        <div className="flex items-center gap-1.5">
            <img src="/files/icons/wifi.webp" alt="" className={`h-3.5 brightness-0 ${dark ? "invert" : ""}`} />
            <img src="/files/icons/battery2.png" alt="" className={`h-3 brightness-0 ${dark ? "invert" : ""}`} />
        </div>
    </div>
);

const AppIcon = ({ app, onOpen }) => {
    const tile = (
        <span className={`mobile-icon-tile ${app.fill ? "is-filled" : ""}`}>
            {app.Icon ? <app.Icon strokeWidth={1.6} /> : <img src={app.icon} alt="" />}
        </span>
    );
    const label = <span className="mobile-icon-label">{app.name}</span>;

    if (app.href) {
        return (
            <a className="mobile-app-icon" href={app.href} target="_blank" rel="noopener noreferrer">
                {tile}
                {label}
            </a>
        );
    }

    return (
        <button type="button" className="mobile-app-icon" onClick={onOpen}>
            {tile}
            {label}
        </button>
    );
};

const ProjectsFolderIcon = ({ onOpen }) => (
    <button type="button" className="mobile-app-icon" onClick={onOpen}>
        <span className="mobile-icon-tile mobile-folder-tile">
            {markdownWindowsList.slice(0, 9).map(({ key }) => (
                <img key={key} src="/files/icons/folder.png" alt="" />
            ))}
        </span>
        <span className="mobile-icon-label">Projects</span>
    </button>
);

const ProjectsFolder = ({ onClose, onOpenProject }) => (
    <div className="mobile-folder-overlay" onClick={onClose}>
        <h2>Projects</h2>
        <div className="mobile-folder-panel" onClick={(e) => e.stopPropagation()}>
            {markdownWindowsList.map(({ key }) => (
                <AppIcon key={key} app={APPS[key]} onOpen={() => onOpenProject(key)} />
            ))}
        </div>
    </div>
);

const HomeIndicator = ({ dark, onHome }) => {
    const touchStartY = useRef(null);

    return (
        <button
            type="button"
            className="mobile-home-indicator"
            aria-label="Go to home screen"
            onClick={onHome}
            onTouchStart={(e) => {
                touchStartY.current = e.touches[0].clientY;
            }}
            onTouchEnd={(e) => {
                const startY = touchStartY.current;
                touchStartY.current = null;
                // Swipe up from the bar, like iOS
                if (startY !== null && startY - e.changedTouches[0].clientY > 24) {
                    e.preventDefault();
                    onHome();
                }
            }}
        >
            <span className={dark ? "bg-white/80" : "bg-gray-900/80"} />
        </button>
    );
};

const MobileShell = () => {
    const { openWindow, closeWindow, windows } = useWindowStore();
    const time = useClock();

    const [nav, setNav] = useState(HOME);
    const [closingApp, setClosingApp] = useState(null);
    const navRef = useRef(HOME);
    const pendingBackRef = useRef(false);

    const applyNav = useCallback((next) => {
        const prev = navRef.current;
        if (prev.app && prev.app !== next.app) {
            setClosingApp(prev.app);
        }
        if (next.app && next.app !== prev.app) {
            openWindow(next.app);
        }
        navRef.current = next;
        setNav(next);
    }, [openWindow]);

    // Each screen gets a history entry so the phone's back button/gesture returns home
    const pushNav = (next) => {
        window.history.pushState({ mobileNav: next }, "");
        applyNav(next);
    };

    const goBack = useCallback(() => {
        if (pendingBackRef.current) return;

        const current = readNav(window.history.state);
        if (current.app || current.folder) {
            pendingBackRef.current = true;
            window.history.back();
        } else {
            applyNav(HOME);
        }
    }, [applyNav]);

    useEffect(() => {
        window.history.replaceState({ mobileNav: HOME }, "");

        const onPopState = (event) => {
            pendingBackRef.current = false;
            applyNav(readNav(event.state));
        };

        window.addEventListener("popstate", onPopState);
        return () => window.removeEventListener("popstate", onPopState);
    }, [applyNav]);

    // The app closed itself (e.g. `exit` in the terminal), so leave it
    const activeIsOpen = nav.app ? windows[nav.app]?.isOpen ?? false : true;
    useEffect(() => {
        if (!activeIsOpen) {
            goBack();
        }
    }, [activeIsOpen, goBack]);

    const sheetKey = nav.app ?? closingApp;
    const sheetApp = sheetKey ? APPS[sheetKey] : null;
    const isClosing = !nav.app && !!closingApp;

    const onSheetAnimationEnd = (event) => {
        // Ignore animations bubbling up from inside the app (spinners, the terminal caret)
        if (event.target !== event.currentTarget) return;
        if (isClosing) {
            closeWindow(closingApp);
            setClosingApp(null);
        }
    };

    return (
        <main id="mobile-shell">
            <StatusBar time={time} dark />

            <div className="mobile-home">
                <button
                    type="button"
                    className="mobile-widget"
                    onClick={() => pushNav({ app: "terminal", folder: false })}
                >
                    <p>
                        <span className="text-green-400 font-bold">(base) @Tristan:~% </span>
                        <span className="text-yellow-200 font-semibold">whoami</span>
                    </p>
                    <p className="text-gray-100">tristan-dyson</p>
                    <p className="text-gray-400">Computer &amp; Data Science @ UoN</p>
                </button>

                <div className="mobile-app-grid">
                    <ProjectsFolderIcon onOpen={() => pushNav({ app: null, folder: true })} />
                    <AppIcon app={APPS.blogs} onOpen={() => pushNav({ app: "blogs", folder: false })} />
                    <AppIcon app={APPS.github} onOpen={() => pushNav({ app: "github", folder: false })} />
                    <AppIcon app={LINKEDIN} />
                </div>
            </div>

            <div className="mobile-dock">
                {["terminal", "resume", "contact"].map((key) => (
                    <AppIcon key={key} app={APPS[key]} onOpen={() => pushNav({ app: key, folder: false })} />
                ))}
            </div>

            {nav.folder && (
                <ProjectsFolder
                    onClose={goBack}
                    onOpenProject={(key) => pushNav({ app: key, folder: true })}
                />
            )}

            {sheetApp && (
                <div
                    key={sheetKey}
                    className={`mobile-sheet ${sheetApp.dark ? "is-dark" : ""} ${isClosing ? "is-closing" : ""}`}
                    onAnimationEnd={onSheetAnimationEnd}
                >
                    <StatusBar time={time} dark={sheetApp.dark} />
                    <div id={sheetKey} className="mobile-app">
                        {sheetApp.render()}
                    </div>
                    <HomeIndicator dark={sheetApp.dark} onHome={goBack} />
                </div>
            )}
        </main>
    );
};

export default MobileShell;
