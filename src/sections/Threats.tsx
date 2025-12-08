import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Modal from '../components/Modal';

const threatsData = [
    {
        title: 'PHISHING',
        description: '90% of all cyber attacks start with a phishing email. It is not just spam; it is social engineering designed to trick you into handing over the keys to the kingdom.',
        stat: '3.4 Billion Spam Emails/Day',
        icon: '🎣',
        details: (
            <>
                <h3 style={{ color: 'var(--secondary-color)', marginTop: 0 }}>Mechanism: Social Engineering</h3>
                <p>Phishing works by manipulating human psychology rather than hacking code. Attackers create a sense of urgency ("Your account will be locked!"), curiosity, or fear to bypass critical thinking.</p>

                <h3 style={{ color: 'var(--secondary-color)' }}>2024 Trends: AI-Powered Attacks</h3>
                <p>The rise of Generative AI has made phishing harder to detect. Attackers use LLMs to:</p>
                <ul style={{ paddingLeft: '20px', marginBottom: '1rem' }}>
                    <li>Write perfect, error-free emails in any language.</li>
                    <li>Analyze your public social media to create highly personalized "Spear Phishing" messages.</li>
                    <li>Generate deepfake voice messages ("Vishing") impersonating bosses or family members.</li>
                </ul>

                <div style={{ background: 'rgba(255, 50, 50, 0.1)', padding: '1rem', borderLeft: '4px solid var(--alert-color)', marginTop: '1rem' }}>
                    <strong>Real-World Impact:</strong> In 2024, 80% of reported security incidents were phishing-related, often leading to credential theft for cloud services like Microsoft 365.
                </div>
            </>
        )
    },
    {
        title: 'RANSOMWARE',
        description: 'Imagine your entire digital life locked away in seconds. In 2024, a ransomware attack occurred every 11 seconds globally. It is digital extortion at an industrial scale.',
        stat: '$20 Billion Annual Cost',
        icon: '🔒',
        details: (
            <>
                <h3 style={{ color: 'var(--secondary-color)', marginTop: 0 }}>Mechanism: Encryption & Extortion</h3>
                <p>Ransomware is malware that encrypts your files using military-grade algorithms. Without the unique decryption key held by the attacker, your data is mathematically impossible to recover.</p>

                <h3 style={{ color: 'var(--secondary-color)' }}>The "Double Extortion" Tactic</h3>
                <p>Modern attackers don't just lock your data; they steal it first. If you refuse to pay the ransom for the key, they threaten to leak your sensitive photos, emails, or customer data online. This puts pressure on victims to pay even if they have backups.</p>

                <h3 style={{ color: 'var(--secondary-color)' }}>RaaS (Ransomware-as-a-Service)</h3>
                <p>Cybercrime is now a business. Sophisticated developers sell "Ransomware Kits" to less skilled criminals on the dark web, taking a cut of the profits. This has led to an explosion in the number of attacks.</p>
            </>
        )
    },
    {
        title: 'MALWARE',
        description: 'Silent, invisible, and destructive. From keyloggers stealing passwords to botnets using your device for attacks, malware is the weapon of choice for modern cybercriminals.',
        stat: '560,000 New Pieces/Day',
        icon: '🦠',
        details: (
            <>
                <h3 style={{ color: 'var(--secondary-color)', marginTop: 0 }}>Types of Modern Malware</h3>
                <ul style={{ paddingLeft: '20px', marginBottom: '1rem' }}>
                    <li><strong>Infostealers:</strong> Silent programs that harvest saved passwords, cookies, and credit card numbers from your browser.</li>
                    <li><strong>Fileless Malware:</strong> Malicious code that lives only in your computer's memory (RAM), leaving no files on the hard drive for antivirus to scan.</li>
                    <li><strong>Botnets:</strong> Malware that turns your device into a "zombie," controlled remotely to attack other targets (like in DDoS attacks) without you knowing.</li>
                </ul>

                <h3 style={{ color: 'var(--secondary-color)' }}>AI-Powered Malware</h3>
                <p>New "polymorphic" malware uses AI to rewrite its own code every time it infects a new system, changing its digital fingerprint to evade detection by traditional antivirus software.</p>
            </>
        )
    },
    {
        title: 'IOT ATTACKS',
        description: 'Your smart fridge, thermostat, and baby monitor are all potential entry points. As we connect more devices, we create more vulnerabilities.',
        stat: '1.5 Billion Attacks/Year',
        icon: '🌐',
        details: (
            <>
                <h3 style={{ color: 'var(--secondary-color)', marginTop: 0 }}>The Weakest Link</h3>
                <p>Internet of Things (IoT) devices often lack basic security features. They are shipped with default passwords (like "admin/admin") that users rarely change, making them easy targets for botnets.</p>

                <h3 style={{ color: 'var(--secondary-color)' }}>Mirai Botnet</h3>
                <p>The infamous Mirai botnet scanned the internet for insecure IoT devices and used them to launch massive DDoS attacks, taking down major websites like Twitter, Netflix, and Reddit.</p>

                <h3 style={{ color: 'var(--secondary-color)' }}>Privacy Risks</h3>
                <p>Compromised cameras and microphones can be used for spying. Smart locks can be unlocked remotely. The convenience of a connected home comes with significant privacy trade-offs.</p>
            </>
        )
    }
];

const Threats: React.FC = () => {
    const [selectedThreat, setSelectedThreat] = useState<typeof threatsData[0] | null>(null);

    return (
        <section style={{
            minHeight: '100vh',
            padding: '4rem 1rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'var(--bg-color)'
        }}>
            <motion.h2
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                style={{
                    fontSize: 'clamp(2rem, 5vw, 3rem)',
                    marginBottom: '3rem',
                    color: 'var(--alert-color)',
                    textShadow: '0 0 10px var(--alert-color)'
                }}
            >
                THE DIGITAL BATTLEFIELD
            </motion.h2>

            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '2rem',
                width: '100%',
                maxWidth: '1200px'
            }}>
                {threatsData.map((threat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2, duration: 0.6 }}
                        whileHover={{ scale: 1.05, boxShadow: '0 0 20px var(--alert-color)' }}
                        onClick={() => setSelectedThreat(threat)}
                        style={{
                            background: 'rgba(20, 20, 20, 0.8)',
                            border: '1px solid var(--alert-color)',
                            padding: '2rem',
                            borderRadius: '8px',
                            width: '100%',
                            maxWidth: '350px',
                            textAlign: 'center',
                            cursor: 'pointer',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                    >
                        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{threat.icon}</div>
                        <h3 style={{ color: 'var(--text-color)', marginBottom: '1rem' }}>{threat.title}</h3>
                        <p style={{ color: '#aaa', marginBottom: '1.5rem', lineHeight: '1.6' }}>{threat.description}</p>
                        <div style={{
                            borderTop: '1px solid #333',
                            paddingTop: '1rem',
                            color: 'var(--primary-color)',
                            fontWeight: 'bold',
                            fontFamily: 'var(--font-mono)'
                        }}>
                            {threat.stat}
                        </div>
                        <div style={{
                            marginTop: '1rem',
                            fontSize: '0.8rem',
                            color: 'var(--alert-color)',
                            textTransform: 'uppercase',
                            letterSpacing: '1px'
                        }}>
                            [ Click to Analyze ]
                        </div>
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '4px',
                            background: 'var(--alert-color)'
                        }}></div>
                    </motion.div>
                ))}
            </div>

            <Modal
                isOpen={!!selectedThreat}
                onClose={() => setSelectedThreat(null)}
                title={selectedThreat?.title || ''}
            >
                {selectedThreat?.details}
            </Modal>
        </section>
    );
};

export default Threats;
