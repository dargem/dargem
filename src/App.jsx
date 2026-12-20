import gsap from "gsap";
import { Draggable } from "gsap/all";
import { useEffect, useMemo, useState } from "react";

import { NavBar, Dock, Desktop } from "#components";
import { TerminalWindow, ResumeWindow, ContactWindow, MarkdownWindowContent, BlogsWindow, GithubWindow, ProjectsWindow } from "#windows";
import WindowWrapper from "#hoc/WindowWrapper";
import MobileShell from "./mobile/MobileShell.jsx";
import { markdownWindowsList } from "#store/window.js";

gsap.registerPlugin(Draggable);

// Phones get the phone home screen; so does any window too narrow for the desktop layout
const MOBILE_MAX_WIDTH = 768;

const isMobileDevice = () => {
    if (typeof navigator === "undefined") {
        return false;
    }

    const isPhone = navigator.userAgentData?.mobile
        ?? /Android.+Mobile|iPhone|iPod|IEMobile|Opera Mini/i.test(navigator.userAgent);

    return isPhone || window.innerWidth < MOBILE_MAX_WIDTH;
};

const App = () => {
    const [isMobile, setIsMobile] = useState(isMobileDevice);

    useEffect(() => {
        const updateMobileState = () => setIsMobile(isMobileDevice());

        window.addEventListener("resize", updateMobileState);

        return () => window.removeEventListener("resize", updateMobileState);
    }, []);

    // Prevent browser from scrolling the main viewport when offscreen elements (like iframes or inputs) are focused
    useEffect(() => {
        const handleScroll = () => {
            window.scrollTo(0, 0);
            document.documentElement.scrollTop = 0;
            document.documentElement.scrollLeft = 0;
            document.body.scrollTop = 0;
            document.body.scrollLeft = 0;
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const dynamicWindows = useMemo(() => {
        return markdownWindowsList.map(({ key, title, content, url }) => {
            const Component = () => (
                <MarkdownWindowContent title={title} content={content} url={url} windowKey={key} />
            );
            const Wrapped = WindowWrapper(Component, key);
            return { key, Wrapped };
        });
    }, []);

    if (isMobile) {
        return <MobileShell />;
    }

    return (
        <main>
            <NavBar />
            <Desktop />
            <Dock />

            <TerminalWindow/>
            <ContactWindow/>
            <ResumeWindow/>
            <BlogsWindow/>
            <GithubWindow/>
            <ProjectsWindow/>

            {dynamicWindows.map((windowConfig) => {
                const WrappedWindow = windowConfig.Wrapped;
                return <WrappedWindow key={windowConfig.key} />;
            })}
        </main>
    );
};

export default App;