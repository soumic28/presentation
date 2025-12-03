import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
    return (
        <section style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle at 50% 50%, rgba(0, 255, 65, 0.1) 0%, rgba(5, 5, 5, 1) 70%)',
                zIndex: -1
            }}></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                style={{ textAlign: 'center', zIndex: 1 }}
            >
                <h1
                    className="glitch-text"
                    data-text="CYBER SECURITY"
                    style={{
                        fontSize: '4rem',
                        marginBottom: '1rem',
                        color: 'var(--text-color)'
                    }}
                >
                    CYBER SECURITY
                </h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    style={{
                        fontSize: '1.5rem',
                        color: 'var(--primary-color)',
                        fontFamily: 'var(--font-mono)',
                        maxWidth: '800px',
                        lineHeight: '1.5'
                    }}
                >
                    IN A WORLD RUN BY CODE, SECURITY IS SURVIVAL.
                </motion.p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                style={{
                    position: 'absolute',
                    bottom: '50px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}
            >
                <p style={{ marginBottom: '10px', fontSize: '0.8rem', opacity: 0.7 }}>SCROLL TO INITIALIZE</p>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    style={{
                        width: '2px',
                        height: '40px',
                        background: 'var(--secondary-color)'
                    }}
                />
            </motion.div>
        </section>
    );
};

export default Hero;
