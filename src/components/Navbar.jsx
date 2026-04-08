import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const links = ['ABOUT', 'EXPERIENCE', 'WORK', 'IMPACT', 'DAILY INSIGHTS', 'LET\'S TALK'];
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleNavClick = () => {
        setMobileMenuOpen(false);
    };

    return (
        <>
            <motion.header
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', damping: 20, stiffness: 100, delay: 0.1 }}
                style={{
                    position: 'fixed',
                    top: '25px',
                    left: '50%',
                    x: '-50%',
                    width: '90%',
                    maxWidth: '1100px',
                    padding: '12px 30px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    zIndex: 100,
                    background: 'rgba(15, 8, 25, 0.45)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '50px',
                    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4)'
                }}
            >
                <Logo />

                {/* Desktop Navigation */}
                <motion.nav
                    initial="hidden"
                    animate="visible"
                    variants={{
                        visible: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } }
                    }}
                    style={{
                        display: 'none',
                        '@media (min-width: 768px)': {
                            display: 'flex'
                        },
                        gap: '35px',
                        alignItems: 'center'
                    }}
                    className="nav-desktop"
                >
                    {links.map((link, i) => (
                        <motion.div
                            key={i}
                            variants={{
                                hidden: { opacity: 0, y: -20 },
                                visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120 } }
                            }}
                        >
                            {link === "LET'S TALK" ? (
                                <motion.a
                                    href="#contact"
                                    whileHover={{ scale: 1.05, backgroundColor: 'var(--accent)', color: 'var(--primary)', boxShadow: '0 0 20px rgba(255, 162, 217, 0.4)' }}
                                    whileTap={{ scale: 0.95 }}
                                    style={{
                                        padding: '10px 28px',
                                        borderRadius: '30px',
                                        background: 'transparent',
                                        border: '1px solid var(--accent)',
                                        color: 'var(--accent)',
                                        fontSize: '0.75rem',
                                        fontWeight: 600,
                                        letterSpacing: '1.5px',
                                        transition: 'all 0.3s ease',
                                        cursor: 'pointer',
                                        display: 'inline-block'
                                    }}
                                >
                                    {link}
                                </motion.a>
                            ) : (
                                <motion.a
                                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                                    className="nav-link"
                                    whileHover={{ y: -2 }}
                                    style={{
                                        fontSize: '0.75rem',
                                        fontWeight: 500,
                                        letterSpacing: '2px',
                                        color: 'var(--text-light)',
                                        position: 'relative',
                                        cursor: 'pointer',
                                        display: 'inline-block'
                                    }}
                                >
                                    {link}
                                </motion.a>
                            )}
                        </motion.div>
                    ))}
                </motion.nav>

                {/* Mobile Menu Button */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-light)',
                        cursor: 'pointer',
                        padding: '8px',
                        zIndex: 101,
                    }}
                    className="nav-mobile-button"
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.button>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileMenuOpen(false)}
                            style={{
                                position: 'fixed',
                                inset: 0,
                                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                zIndex: 99,
                                backdropFilter: 'blur(4px)',
                                top: '70px'
                            }}
                        />

                        {/* Mobile Menu */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                            style={{
                                position: 'fixed',
                                top: '80px',
                                left: '5%',
                                right: '5%',
                                zIndex: 100,
                                background: 'rgba(15, 8, 25, 0.95)',
                                backdropFilter: 'blur(20px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '16px',
                                padding: '20px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '12px',
                                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4)'
                            }}
                        >
                            {links.map((link, i) => (
                                <motion.a
                                    key={i}
                                    href={link === "LET'S TALK" ? "#contact" : `#${link.toLowerCase().replace(' ', '-')}`}
                                    onClick={handleNavClick}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    whileHover={{
                                        paddingLeft: '12px',
                                        color: link === "LET'S TALK" ? 'var(--primary)' : 'var(--accent)'
                                    }}
                                    style={{
                                        padding: '12px 16px',
                                        color: link === "LET'S TALK" ? 'var(--primary)' : 'var(--text-light)',
                                        backgroundColor: link === "LET'S TALK" ? 'var(--accent)' : 'rgba(255, 255, 255, 0.05)',
                                        borderRadius: '8px',
                                        fontSize: '0.9rem',
                                        fontWeight: 500,
                                        letterSpacing: '1px',
                                        cursor: 'pointer',
                                        textDecoration: 'none',
                                        transition: 'all 0.3s',
                                        textAlign: 'center'
                                    }}
                                >
                                    {link}
                                </motion.a>
                            ))}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            <style>
                {`
                    @media (min-width: 768px) {
                        .nav-desktop {
                            display: flex !important;
                        }
                        .nav-mobile-button {
                            display: none !important;
                        }
                    }

                    @media (max-width: 767px) {
                        .nav-desktop {
                            display: none !important;
                        }
                        .nav-mobile-button {
                            display: flex !important;
                        }
                    }
                `}
            </style>
        </>
    );
};

export default Navbar;
