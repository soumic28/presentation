import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Modal from '../components/Modal';

const Importance: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const isMobile = windowWidth < 768;

    // Dynamic node positions based on screen size
    const nodes = [
        {
            label: 'FINANCE',
            x: isMobile ? 0 : -250,
            y: isMobile ? -130 : -100
        },
        {
            label: 'PRIVACY',
            x: isMobile ? 0 : 250,
            y: isMobile ? -230 : -100
        },
        {
            label: 'INFRASTRUCTURE',
            x: isMobile ? 0 : 0,
            y: isMobile ? 130 : 150
        }
    ];

    return (
        <section style={{
            minHeight: '100vh',
            padding: '4rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'var(--bg-color)',
            position: 'relative',
            overflow: 'hidden' // Prevent scrollbars if nodes go slightly off
        }}>
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                style={{
                    fontSize: isMobile ? '2rem' : '3rem',
                    marginBottom: '2rem',
                    color: 'var(--secondary-color)',
                    textShadow: '0 0 10px var(--secondary-color)',
                    textAlign: 'center'
                }}
            >
                WHY IT MATTERS
            </motion.h2>

            <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: '800px',
                height: isMobile ? '600px' : '400px', // Taller on mobile for vertical stacking
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                {/* Central Node */}
                <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                    style={{
                        width: isMobile ? '80px' : '100px',
                        height: isMobile ? '80px' : '100px',
                        borderRadius: '50%',
                        background: 'var(--secondary-color)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 10,
                        boxShadow: '0 0 20px var(--secondary-color)',
                        position: 'relative' // Ensure it sits on top
                    }}
                >
                    <span style={{ color: 'var(--bg-color)', fontWeight: 'bold', fontSize: isMobile ? '0.8rem' : '1rem' }}>DATA</span>
                </motion.div>

                {/* Connected Nodes */}
                {nodes.map((node, index) => (
                    <React.Fragment key={index}>
                        <motion.div
                            initial={{ opacity: 0, x: 0, y: 0 }}
                            whileInView={{ opacity: 1, x: node.x, y: node.y }}
                            transition={{ delay: 0.5 + index * 0.2, duration: 0.8 }}
                            style={{
                                position: 'absolute',
                                width: isMobile ? '140px' : '160px',
                                padding: '10px',
                                background: 'rgba(0, 255, 255, 0.1)',
                                border: '1px solid var(--secondary-color)',
                                color: 'var(--text-color)',
                                textAlign: 'center',
                                borderRadius: '4px',
                                zIndex: 2,
                                fontSize: isMobile ? '0.9rem' : '1rem'
                            }}
                        >
                            {node.label}
                        </motion.div>

                        {/* Connecting Lines */}
                        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'visible', zIndex: 1 }}>
                            <motion.line
                                x1="50%"
                                y1="50%"
                                x2={`calc(50% + ${node.x}px)`}
                                y2={`calc(50% + ${node.y}px)`}
                                stroke="var(--secondary-color)"
                                strokeWidth="2"
                                initial={{ pathLength: 0, opacity: 0 }}
                                whileInView={{ pathLength: 1, opacity: 0.5 }}
                                transition={{ delay: 1 + index * 0.2, duration: 1 }}
                            />
                        </svg>
                    </React.Fragment>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                style={{
                    maxWidth: '800px',
                    textAlign: 'center',
                    marginTop: '2rem',
                    lineHeight: '1.8',
                    color: '#ccc',
                    fontSize: isMobile ? '1rem' : '1.1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2rem',
                    padding: '0 1rem'
                }}
            >
                <p>
                    In our hyper-connected world, a breach in one sector ripples through the entire ecosystem.
                    <span style={{ color: 'var(--secondary-color)' }}> Financial systems</span> rely on secure infrastructure.
                    <span style={{ color: 'var(--secondary-color)' }}> Privacy</span> depends on encrypted data.
                    When one node fails, the integrity of the whole network is compromised.
                    Cybersecurity isn't just IT support; it's the foundation of modern society.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05, background: 'var(--secondary-color)', color: 'var(--bg-color)' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsModalOpen(true)}
                    style={{
                        padding: '1rem 2rem',
                        background: 'transparent',
                        border: '1px solid var(--secondary-color)',
                        color: 'var(--secondary-color)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        borderRadius: '4px',
                        transition: 'all 0.3s'
                    }}
                >
                    READ FULL REPORT
                </motion.button>
            </motion.div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="THE RIPPLE EFFECT: 2024 IMPACT REPORT"
            >
                <h3 style={{ color: 'var(--secondary-color)', marginTop: 0 }}>Financial Impact</h3>
                <p>The average cost of a data breach reached an all-time high of <strong>$4.88 million</strong> in 2024. This isn't just big business; 60% of small businesses that suffer a cyber attack go out of business within six months.</p>

                <h3 style={{ color: 'var(--secondary-color)' }}>The Human Element</h3>
                <p>Despite advanced firewalls and AI defense systems, <strong>68% of breaches involve a non-malicious human element</strong>. This means a simple mistake—like clicking a link or using a weak password—is the biggest risk factor.</p>

                <h3 style={{ color: 'var(--secondary-color)' }}>Infrastructure Vulnerability</h3>
                <p>Cyber attacks on critical infrastructure (power grids, water systems, hospitals) have increased by 30%. These aren't just data leaks; they are potential life-or-death situations. In 2024, ransomware attacks on healthcare organizations caused significant delays in patient care.</p>

                <h3 style={{ color: 'var(--secondary-color)' }}>National Security</h3>
                <p>Cyber warfare is the new battlefield. State-sponsored attacks target government agencies, defense contractors, and election systems. Protecting digital borders is now as crucial as protecting physical ones.</p>

                <div style={{
                    marginTop: '2rem',
                    padding: '1.5rem',
                    background: 'rgba(0, 243, 255, 0.1)',
                    border: '1px solid var(--secondary-color)',
                    borderRadius: '8px'
                }}>
                    <h4 style={{ margin: '0 0 1rem 0', color: 'var(--secondary-color)' }}>KEY TAKEAWAY</h4>
                    <p style={{ margin: 0 }}>Cybersecurity is a shared responsibility. Your personal device could be the entry point for an attack on your employer, your bank, or your government.</p>
                </div>
            </Modal>
        </section>
    );
};

export default Importance;
