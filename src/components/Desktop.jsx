import { useLayoutEffect, useRef, useState } from "react";
import useWindowStore, { markdownWindowsList } from "#store/window.js";

const TOP_OFFSET = 40;
const LEFT_OFFSET = 40;
const ROW_HEIGHT = 140;
const COLUMN_WIDTH = 120;
const BOTTOM_MARGIN = 24;

const Desktop = () => {
    const { openWindow, closeWindow, windows } = useWindowStore();
    const homeRef = useRef(null);
    const [rowsPerColumn, setRowsPerColumn] = useState(markdownWindowsList.length);

    // Fit as many folders in a column as the viewport allows, then wrap to the next column
    useLayoutEffect(() => {
        const updateRows = () => {
            const homeTop = homeRef.current?.getBoundingClientRect().top ?? 0;
            const available = window.innerHeight - homeTop - TOP_OFFSET - BOTTOM_MARGIN;
            setRowsPerColumn(Math.max(1, Math.floor(available / ROW_HEIGHT)));
        };

        updateRows();
        window.addEventListener("resize", updateRows);
        return () => window.removeEventListener("resize", updateRows);
    }, []);

    return (
        <section id="home" ref={homeRef}>
            <ul>
                {markdownWindowsList.map(({ key, title }, index) => {
                    const row = index % rowsPerColumn;
                    const column = Math.floor(index / rowsPerColumn);
                    const topPosition = TOP_OFFSET + row * ROW_HEIGHT;
                    const leftPosition = LEFT_OFFSET + column * COLUMN_WIDTH;

                    return (
                        <li
                            key={key}
                            className="group absolute select-none flex items-center flex-col cursor-pointer"
                            style={{ top: `${topPosition}px`, left: `${leftPosition}px` }}
                            onClick={() => {
                                windows[key].isOpen ? closeWindow(key) : openWindow(key);
                            }}
                        >
                            <img
                                src="/files/icons/folder.png"
                                alt={title}
                                className="w-23 h-23 object-contain p-1 rounded-md group-hover:bg-gray-950/10 transition-colors"
                            />
                                <p className="mt-1 w-24 px-1.5 py-0.5 text-sm leading-tight text-center text-white whitespace-normal break-words rounded-md group-hover:bg-blue-500 transition-colors">
                                {title}
                            </p>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
};

export default Desktop;
