import React from 'react';
import { motion } from 'framer-motion';

const Conclusion: React.FC = () => {
    const text = "THE FUTURE IS SECURE ONLY IF YOU ARE.";

    return (
        <section style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'var(--bg-color)',
            textAlign: 'center',
            padding: '2rem'
        }}>
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
            >
                <h2 style={{
                    fontSize: '3rem',
                    marginBottom: '2rem',
                    color: 'var(--text-color)',
                    fontFamily: 'var(--font-mono)'
                }}>
                    {text.split('').map((char, index) => (
                        <motion.span
                            key={index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: index * 0.05, duration: 0.1 }}
                        >
                            {char}
                        </motion.span>
                    ))}
                </h2>
            </motion.div>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 0.8 }}
                style={{
                    fontSize: '1.2rem',
                    marginBottom: '3rem',
                    color: '#aaa',
                    maxWidth: '600px',
                    lineHeight: '1.6'
                }}
            >
                Cybersecurity is not a product you buy, but a process you practice.
                It requires constant vigilance, adaptation, and awareness.
                <br /><br />
                The digital world is vast and dangerous, but with the right knowledge, you can navigate it safely.
            </motion.p>

            <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1 }}
                transition={{ delay: 2.5, duration: 0.5 }}
                className="cyber-btn"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
                REINITIALIZE SYSTEM
            </motion.button>
        </section>
    );
};

export default Conclusion;
