import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Modal from '../components/Modal';

const solutionsData = [
    {
        id: 1,
        label: 'Enable Two-Factor Authentication (2FA)',
        impact: 30,
        context: 'Stops 99.9% of automated attacks.',
        guide: (
            <>
                <h3 style={{ color: 'var(--primary-color)', marginTop: 0 }}>How to Implement 2FA</h3>
                <p>Two-Factor Authentication adds a second layer of defense. Even if a hacker steals your password, they can't access your account without the second factor.</p>

                <h4>Step-by-Step:</h4>
                <ol style={{ paddingLeft: '20px', marginBottom: '1rem' }}>
                    <li>Download an Authenticator App (Google Authenticator, Microsoft Authenticator, or Authy). Avoid using SMS (text messages) if possible, as they can be intercepted ("SIM Swapping").</li>
                    <li>Go to the Security settings of your important accounts (Email, Banking, Social Media).</li>
                    <li>Select "Turn on 2-Step Verification" or "2FA".</li>
                    <li>Scan the QR code with your app.</li>
                    <li><strong>Crucial:</strong> Save the "Backup Codes" in a safe, offline place (like a notebook).</li>
                </ol>
            </>
        )
    },
    {
        id: 2,
        label: 'Use Strong, Unique Passwords',
        impact: 25,
        context: 'Prevents credential stuffing and brute force.',
        guide: (
            <>
                <h3 style={{ color: 'var(--primary-color)', marginTop: 0 }}>Password Mastery</h3>
                <p>Humans are bad at remembering random strings. We use "Password123" or reuse the same password everywhere. This is deadly.</p>

                <h4>The Solution: Password Managers</h4>
                <p>Tools like Bitwarden, 1Password, or Dashlane generate and store complex, unique passwords for every site. You only need to remember ONE strong "Master Password".</p>

                <h4>What makes a strong password?</h4>
                <ul style={{ paddingLeft: '20px', marginBottom: '1rem' }}>
                    <li><strong>Length is key:</strong> 12+ characters is the new minimum.</li>
                    <li><strong>Entropy:</strong> Use a mix of letters, numbers, and symbols.</li>
                    <li><strong>Passphrases:</strong> "Correct-Horse-Battery-Staple" is easier to remember and harder to crack than "Tr0ub4dor&3".</li>
                </ul>
            </>
        )
    },
    {
        id: 3,
        label: 'Keep Software Updated',
        impact: 20,
        context: 'Patches known vulnerabilities hackers exploit.',
        guide: (
            <>
                <h3 style={{ color: 'var(--primary-color)', marginTop: 0 }}>The Importance of Updates</h3>
                <p>Software updates are not just about new features; they contain critical security patches. Hackers constantly scan the internet for devices running old, vulnerable software.</p>

                <h4>Best Practices:</h4>
                <ul style={{ paddingLeft: '20px', marginBottom: '1rem' }}>
                    <li><strong>Enable Auto-Updates:</strong> Turn this on for your OS (Windows/macOS/iOS/Android) and your browser.</li>
                    <li><strong>Don't Ignore "Restart Required":</strong> A patch isn't applied until the system restarts. Do it immediately.</li>
                    <li><strong>IoT Devices:</strong> Check for firmware updates for your router, smart cameras, and other connected devices at least once a month.</li>
                </ul>
            </>
        )
    },
    {
        id: 4,
        label: 'Use a VPN on Public Wi-Fi',
        impact: 15,
        context: 'Encrypts your traffic from prying eyes.',
        guide: (
            <>
                <h3 style={{ color: 'var(--primary-color)', marginTop: 0 }}>Public Wi-Fi Dangers</h3>
                <p>Public Wi-Fi (cafes, airports) is often unencrypted. Anyone on the same network can potentially intercept your data ("Man-in-the-Middle" attack).</p>

                <h4>How a VPN Helps:</h4>
                <p>A Virtual Private Network (VPN) creates an encrypted tunnel between your device and the internet. Even if a hacker intercepts your data, it looks like gibberish.</p>

                <div style={{ background: 'rgba(255, 200, 0, 0.1)', padding: '1rem', borderLeft: '4px solid #ffcc00', marginTop: '1rem' }}>
                    <strong>Warning:</strong> Avoid "Free" VPNs. They often sell your data to pay for their servers. Use reputable paid services like ProtonVPN, Mullvad, or NordVPN.
                </div>
            </>
        )
    },
    {
        id: 5,
        label: 'Regular Data Backups',
        impact: 10,
        context: 'Your only safety net against ransomware.',
        guide: (
            <>
                <h3 style={{ color: 'var(--primary-color)', marginTop: 0 }}>The 3-2-1 Backup Rule</h3>
                <p>If you get hit by ransomware, backups are the only way to restore your data without paying the criminal.</p>

                <h4>The Strategy:</h4>
                <ul style={{ paddingLeft: '20px', marginBottom: '1rem' }}>
                    <li><strong>3 Copies of Data:</strong> One primary, two backups.</li>
                    <li><strong>2 Different Media:</strong> e.g., One on a cloud service (Google Drive, iCloud), one on a physical hard drive.</li>
                    <li><strong>1 Offsite:</strong> Keep one copy in a different physical location (cloud counts) to protect against fire or theft.</li>
                </ul>
            </>
        )
    }
];

const Solutions: React.FC = () => {
    const [checkedItems, setCheckedItems] = useState<number[]>([]);
    const [selectedGuide, setSelectedGuide] = useState<typeof solutionsData[0] | null>(null);

    const toggleItem = (id: number) => {
        if (checkedItems.includes(id)) {
            setCheckedItems(checkedItems.filter(item => item !== id));
        } else {
            setCheckedItems([...checkedItems, id]);
        }
    };

    const currentScore = checkedItems.reduce((acc, id) => {
        const item = solutionsData.find(s => s.id === id);
        return acc + (item ? item.impact : 0);
    }, 0);

    return (
        <section style={{
            minHeight: '100vh',
            padding: '4rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'var(--bg-color)'
        }}>
            <motion.h2
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                style={{
                    fontSize: '3rem',
                    marginBottom: '3rem',
                    color: 'var(--primary-color)',
                    textShadow: '0 0 10px var(--primary-color)'
                }}
            >
                YOUR ARMOR
            </motion.h2>

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '2rem',
                width: '100%',
                maxWidth: '800px'
            }}>
                <div style={{
                    background: 'rgba(20, 20, 20, 0.8)',
                    padding: '2rem',
                    borderRadius: '8px',
                    border: '1px solid var(--primary-color)'
                }}>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--text-color)' }}>SECURITY CHECKLIST</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {solutionsData.map(item => (
                            <div
                                key={item.id}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '10px',
                                    background: checkedItems.includes(item.id) ? 'rgba(0, 255, 65, 0.1)' : 'transparent',
                                    border: `1px solid ${checkedItems.includes(item.id) ? 'var(--primary-color)' : '#333'}`,
                                    borderRadius: '4px',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <div
                                    onClick={() => toggleItem(item.id)}
                                    style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', flex: 1 }}
                                >
                                    <div style={{
                                        width: '20px',
                                        height: '20px',
                                        border: '1px solid var(--primary-color)',
                                        marginRight: '15px',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        background: checkedItems.includes(item.id) ? 'var(--primary-color)' : 'transparent'
                                    }}>
                                        {checkedItems.includes(item.id) && <span style={{ color: 'var(--bg-color)', fontWeight: 'bold' }}>✓</span>}
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span style={{ color: checkedItems.includes(item.id) ? 'var(--primary-color)' : '#aaa', fontWeight: 'bold' }}>{item.label}</span>
                                        <span style={{ fontSize: '0.8rem', color: '#666', marginTop: '4px' }}>{item.context}</span>
                                    </div>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedGuide(item);
                                    }}
                                    style={{
                                        background: 'transparent',
                                        border: '1px solid #666',
                                        color: '#666',
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        cursor: 'pointer',
                                        fontSize: '0.8rem',
                                        marginLeft: '10px',
                                        fontFamily: 'var(--font-mono)'
                                    }}
                                >
                                    GUIDE
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{
                    background: 'rgba(20, 20, 20, 0.8)',
                    padding: '2rem',
                    borderRadius: '8px',
                    border: '1px solid var(--secondary-color)',
                    textAlign: 'center'
                }}>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--text-color)' }}>SECURITY SCORE</h3>
                    <div style={{
                        width: '100%',
                        height: '30px',
                        background: '#333',
                        borderRadius: '15px',
                        overflow: 'hidden',
                        position: 'relative'
                    }}>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${currentScore}%` }}
                            transition={{ duration: 0.5 }}
                            style={{
                                height: '100%',
                                background: `linear-gradient(90deg, var(--alert-color) 0%, var(--secondary-color) 50%, var(--primary-color) 100%)`
                            }}
                        />
                    </div>
                    <div style={{ marginTop: '1rem', fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-color)' }}>
                        {currentScore}%
                    </div>
                </div>
            </div>

            <Modal
                isOpen={!!selectedGuide}
                onClose={() => setSelectedGuide(null)}
                title={selectedGuide?.label || ''}
            >
                {selectedGuide?.guide}
            </Modal>
        </section>
    );
};

export default Solutions;
