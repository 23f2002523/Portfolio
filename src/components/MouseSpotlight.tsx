import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const MouseSpotlight = () => {
    const [hovered, setHovered] = useState(false);
    const mouseX = useSpring(0, { stiffness: 500, damping: 28 });
    const mouseY = useSpring(0, { stiffness: 500, damping: 28 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
            setHovered(true);
        };

        const handleMouseLeave = () => {
            setHovered(false);
        };

        const handleMouseEnter = () => {
            setHovered(true);
        }

        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);
        };
    }, [mouseX, mouseY]);

    return (
        <motion.div
            className="fixed top-0 left-0 w-80 h-80 bg-accent/20 rounded-full blur-[100px] pointer-events-none z-0 transform -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
            style={{
                x: mouseX,
                y: mouseY,
                opacity: hovered ? 1 : 0,
            }}
        />
    );
};

export default MouseSpotlight;
