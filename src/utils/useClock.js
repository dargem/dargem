import { useEffect, useState } from "react";
import dayjs from "dayjs";

// Current time as a dayjs object, refreshed often enough that the minute display never lags much
const useClock = (intervalMs = 10_000) => {
    const [now, setNow] = useState(() => dayjs());

    useEffect(() => {
        const id = setInterval(() => setNow(dayjs()), intervalMs);
        return () => clearInterval(id);
    }, [intervalMs]);

    return now;
};

export default useClock;
