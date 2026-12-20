import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControls";
import useWindowStore, { markdownWindowsList } from "#store/window.js";
import { ArrowUpRight } from "lucide-react";

// GitHub's language colours, for the dot on language tags (C++20 and C++23 count as C++)
const LANGUAGE_COLORS = {
    "C++": "#f34b7d",
    Java: "#b07219",
    Python: "#3572A5",
    Lua: "#000080",
    QML: "#44a51c",
};

const tagColor = (tag) => LANGUAGE_COLORS[tag] ?? LANGUAGE_COLORS[tag.replace(/\d+$/, "")];

// Finder-style overview of every project; opened from "Projects" in the navbar and "Portfolio" in the dock.
// Order, descriptions and tags come from projectDetails in #constants.
const Projects = () => {
    const { openWindow } = useWindowStore();

    return (
        <>
            <div className="window-header">
                <WindowControls target="projects" />
                <h2>Projects</h2>
            </div>

            <div
                className="projects-body"
                style={{ maxHeight: "calc(var(--window-height, 65vh) - 56px)" }}
            >
                <ul className="projects-grid">
                    {markdownWindowsList.map(({ key, title, description, tags }) => (
                        <li key={key}>
                            <button type="button" className="project-card" onClick={() => openWindow(key)}>
                                <div className="project-card-title">
                                    <h3>{title}</h3>
                                    <ArrowUpRight aria-hidden="true" />
                                </div>
                                {description && <p>{description}</p>}
                                {tags.length > 0 && (
                                    <ul className="project-tags">
                                        {tags.map((tag) => {
                                            const color = tagColor(tag);
                                            return (
                                                <li key={tag}>
                                                    {color && <span style={{ backgroundColor: color }} />}
                                                    {tag}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                )}
                            </button>
                        </li>
                    ))}
                </ul>
                <p className="projects-footer">{markdownWindowsList.length} items</p>
            </div>
        </>
    );
};

const ProjectsWindow = WindowWrapper(Projects, "projects");

export default ProjectsWindow;
