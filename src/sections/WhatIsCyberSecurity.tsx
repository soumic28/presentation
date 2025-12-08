import React from 'react';
import { motion } from 'framer-motion';

const WhatIsCyberSecurity: React.FC = () => {
    return (
        <section style={{
            minHeight: '100vh',
            padding: '4rem 1rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'var(--bg-color)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                style={{
                    maxWidth: '900px',
                    width: '100%',
                    zIndex: 2
                }}
            >
                <h2 style={{
                    fontSize: 'clamp(2rem, 5vw, 3rem)',
                    marginBottom: '2rem',
                    color: 'var(--primary-color)',
                    textShadow: '0 0 10px var(--primary-color)',
                    textAlign: 'center',
                    textTransform: 'uppercase'
                }}>
                    What is Cybersecurity?
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '2rem',
                    marginTop: '3rem'
                }}>
                    <motion.div
                        whileHover={{ scale: 1.02, borderColor: 'var(--primary-color)' }}
                        style={{
                            padding: '2rem',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '8px',
                            backdropFilter: 'blur(10px)'
                        }}
                    >
                        <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem', fontSize: '1.5rem' }}>
                            DEFINITION
                        </h3>
                        <p style={{ lineHeight: '1.6', color: '#ccc' }}>
                            Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks. These cyberattacks are usually aimed at accessing, changing, or destroying sensitive information; extorting money from users; or interrupting normal business processes.
                        </p>
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.02, borderColor: 'var(--secondary-color)' }}
                        style={{
                            padding: '2rem',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '8px',
                            backdropFilter: 'blur(10px)'
                        }}
                    >
                        <h3 style={{ color: 'var(--secondary-color)', marginBottom: '1rem', fontSize: '1.5rem' }}>
                            THE CIA TRIAD
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0, color: '#ccc' }}>
                            <li style={{ marginBottom: '1rem' }}>
                                <strong style={{ color: '#fff', display: 'block', marginBottom: '4px' }}>Confidentiality</strong>
                                <span>Keeping secrets secret.</span>
                                <div style={{ fontSize: '0.9rem', color: '#888', fontStyle: 'italic' }}>"Like a diary with a lock."</div>
                            </li>
                            <li style={{ marginBottom: '1rem' }}>
                                <strong style={{ color: '#fff', display: 'block', marginBottom: '4px' }}>Integrity</strong>
                                <span>Ensuring data isn't changed.</span>
                                <div style={{ fontSize: '0.9rem', color: '#888', fontStyle: 'italic' }}>"Like a sealed letter that hasn't been opened."</div>
                            </li>
                            <li>
                                <strong style={{ color: '#fff', display: 'block', marginBottom: '4px' }}>Availability</strong>
                                <span>Access when you need it.</span>
                                <div style={{ fontSize: '0.9rem', color: '#888', fontStyle: 'italic' }}>"Like an ATM that works 24/7."</div>
                            </li>
                        </ul>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    style={{ marginTop: '4rem' }}
                >
                    <h3 style={{ textAlign: 'center', color: '#fff', marginBottom: '2rem' }}>COMMON TERMS DECODED</h3>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1.5rem'
                    }}>
                        {[
                            { term: 'Hacker', def: 'Not always a criminal. Someone who uses technical skills to solve problems (White Hat) or cause trouble (Black Hat).' },
                            { term: 'Malware', def: 'Short for "Malicious Software". Any program designed to harm your computer (Viruses, Ransomware).' },
                            { term: 'Encryption', def: 'Scrambling data so only authorized people can read it. Like a secret code.' },
                            { term: 'Firewall', def: 'A digital security guard that monitors and controls incoming and outgoing network traffic.' }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -5, background: 'rgba(255, 255, 255, 0.05)' }}
                                style={{
                                    padding: '1.5rem',
                                    background: 'rgba(255, 255, 255, 0.02)',
                                    border: '1px solid rgba(255, 255, 255, 0.05)',
                                    borderRadius: '8px',
                                    cursor: 'default'
                                }}
                            >
                                <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem', marginTop: 0 }}>{item.term}</h4>
                                <p style={{ fontSize: '0.9rem', color: '#aaa', lineHeight: '1.5', margin: 0 }}>{item.def}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    style={{
                        marginTop: '3rem',
                        textAlign: 'center',
                        fontSize: '1.2rem',
                        color: '#aaa',
                        fontStyle: 'italic'
                    }}
                >
                    "Security is not a product, but a process."
                    <div style={{ fontSize: '0.9rem', marginTop: '0.5rem', color: 'var(--primary-color)' }}>— Bruce Schneier</div>
                </motion.div>
            </motion.div>

            {/* Background Elements */}
            <div style={{
                position: 'absolute',
                top: '20%',
                left: '-10%',
                width: '400px',
                height: '400px',
                background: 'radial-gradient(circle, rgba(0, 255, 65, 0.05) 0%, transparent 70%)',
                zIndex: 1
            }} />
            <div style={{
                position: 'absolute',
                bottom: '10%',
                right: '-5%',
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(0, 243, 255, 0.05) 0%, transparent 70%)',
                zIndex: 1
            }} />
        </section>
    );
};

export default WhatIsCyberSecurity;
