import { useEffect, useState } from "react";

export const useResizeX = (targetResize = 1013) => {
    const [resized, setResized] = useState(window.innerWidth >= targetResize);

    useEffect(() => {
        const handleResize = () => {
            setResized(window.innerWidth >= targetResize);
        };

        handleResize();  // Set initial value
        window.addEventListener("resize", handleResize);
        
        return () => window.removeEventListener("resize", handleResize);
    }, [targetResize]);

    return resized;
};
