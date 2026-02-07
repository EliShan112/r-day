import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const PetalSVG = ({ className, color }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill={color}
        width="24"
        height="24"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M12 2C9 6 6 11 6 16C6 19 8.5 22 12 22C15.5 22 18 19 18 16C18 11 15 6 12 2Z" stroke="none" />
    </svg>
);

const FloatingPetals = () => {
    // Generate an array of random positions and delays
    const [petals, setPetals] = useState([]);

    useEffect(() => {
        const generatedPetals = Array.from({ length: 30 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100, // percentage for left
            delay: Math.random() * 10,
            duration: 10 + Math.random() * 10,
            scale: 0.5 + Math.random(),
            rotation: Math.random() * 360,
            color: Math.random() > 0.5 ? '#e91e63' : '#ff4081', // mixed pinks/reds
        }));
        setPetals(generatedPetals);
    }, []);

    return (
        <div className="petals-container">
            {petals.map((petal) => (
                <motion.div
                    key={petal.id}
                    className="petal-item"
                    style={{
                        left: `${petal.x}%`,
                    }}
                    initial={{ y: -50, opacity: 0, rotate: 0 }}
                    animate={{
                        y: ["-10vh", "110vh"],
                        opacity: [0, 1, 1, 0],
                        rotate: [0, 360],
                        x: [0, Math.sin(petal.id) * 50] // Swaying motion
                    }}
                    transition={{
                        duration: petal.duration,
                        repeat: Infinity,
                        delay: petal.delay,
                        ease: "linear",
                    }}
                >
                    <PetalSVG
                        className="petal-svg"
                        color={petal.color}
                    />
                </motion.div>
            ))}
        </div>
    );
};

export default FloatingPetals;
