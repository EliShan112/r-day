import { motion } from 'framer-motion';

const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i) => ({
        pathLength: 1,
        opacity: 1,
        transition: {
            pathLength: { delay: i * 0.2, type: 'spring', duration: 1.5, bounce: 0 },
            opacity: { delay: i * 0.2, duration: 0.01 }
        }
    })
};

const fillVariants = {
    hidden: { fillOpacity: 0 },
    visible: {
        fillOpacity: 1,
        transition: { delay: 2, duration: 1 }
    }
};

const Rose = () => {
    // This is a stylized rose SVG
    return (
        <div className="rose-vector">
            <motion.svg
                viewBox="0 0 500 500"
                xmlns="http://www.w3.org/2000/svg"
                initial="hidden"
                animate="visible"
                className="rose-svg"
            >
                {/* Stem */}
                <motion.path
                    d="M250 480 C 250 480 240 350 260 300"
                    stroke="#4caf50"
                    strokeWidth="8"
                    fill="transparent"
                    variants={pathVariants}
                    custom={0}
                />
                {/* Add leaves later if needed, simple stem for now */}

                {/* Petals - Layered to look like a rose */}
                <g transform="translate(250, 200)">
                    {/* Outer Petals */}
                    <motion.path
                        d="M0 0 C -50 40 -100 -20 -50 -60 C 0 -100 50 -60 50 -20 C 100 20 50 80 0 0"
                        fill="#d81b60"
                        stroke="#880e4f"
                        strokeWidth="3"
                        variants={{ ...pathVariants, ...fillVariants }}
                        custom={1}
                    />
                    <motion.path
                        d="M-30 -30 C -80 10 -60 -80 0 -90 C 60 -80 80 10 30 -30"
                        fill="#c2185b"
                        stroke="#880e4f"
                        strokeWidth="3"
                        variants={{ ...pathVariants, ...fillVariants }}
                        custom={2}
                    />
                    <motion.path
                        d="M-20 -20 C -40 20 -60 -40 0 -60 C 60 -40 40 20 20 -20"
                        fill="#e91e63"
                        stroke="#880e4f"
                        strokeWidth="3"
                        variants={{ ...pathVariants, ...fillVariants }}
                        custom={3}
                    />
                    {/* Inner swirl to suggest depth */}
                    <motion.path
                        d="M0 -40 C 10 -50 20 -40 10 -30 C -10 -20 -20 -40 0 -50"
                        fill="#f06292"
                        stroke="#880e4f"
                        strokeWidth="2"
                        variants={{ ...pathVariants, ...fillVariants }}
                        custom={4}
                    />
                </g>
            </motion.svg>
        </div>
    );
};

export default Rose;
