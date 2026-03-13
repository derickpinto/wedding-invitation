import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import config from '../wedding.config.json'

const NAV = [
    { label: 'Story', href: '#story' },
    { label: 'Events', href: '#events' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'RSVP', href: '#rsvp' },
    { label: 'Location', href: '#location' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const handleNav = (href) => {
        setOpen(false)
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <>
            <motion.header
                className="fixed top-0 inset-x-0 z-40 transition-all duration-500"
                animate={{
                    backgroundColor: scrolled ? 'rgba(20, 0, 10, 0.95)' : 'transparent',
                    backdropFilter: scrolled ? 'blur(12px)' : 'blur(0px)',
                    borderBottom: scrolled ? '1px solid rgba(200,168,75,0.15)' : '1px solid transparent',
                }}
            >
                <nav className="max-w-6xl mx-auto px-4 md:px-8 h-14 sm:h-16 flex items-center justify-between">
                    {/* logo / monogram */}
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="font-script text-white/90 hover:text-gold transition-colors duration-300"
                        style={{ fontSize: 'clamp(22px, 4.8vw, 26px)' }}
                    >
                        {config.monogram}
                    </button>

                    {/* desktop links */}
                    <ul className="hidden md:flex items-center gap-7">
                        {NAV.map(n => (
                            <li key={n.href}>
                                <button
                                    onClick={() => handleNav(n.href)}
                                    className="font-serif text-sm tracking-wider text-white/70 hover:text-gold transition-colors duration-300"
                                >
                                    {n.label}
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* mobile hamburger */}
                    <button
                        className="md:hidden flex flex-col gap-[5px] p-2"
                        onClick={() => setOpen(o => !o)}
                        aria-label="Toggle menu"
                    >
                        {[0, 1, 2].map(i => (
                            <motion.span
                                key={i}
                                className="block h-[2px] bg-white/80 rounded-full"
                                style={{ width: 22 }}
                                animate={
                                    open && i === 0 ? { rotate: 45, y: 7 } :
                                        open && i === 1 ? { opacity: 0 } :
                                            open && i === 2 ? { rotate: -45, y: -7 } :
                                                { rotate: 0, y: 0, opacity: 1 }
                                }
                                transition={{ duration: 0.25 }}
                            />
                        ))}
                    </button>
                </nav>
            </motion.header>

            {/* mobile menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-30 flex flex-col items-center justify-center gap-7 md:hidden"
                        style={{ background: 'rgba(20, 0, 10, 0.97)', backdropFilter: 'blur(12px)' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {NAV.map((n, i) => (
                            <motion.button
                                key={n.href}
                                onClick={() => handleNav(n.href)}
                                className="font-script text-white/90 hover:text-gold transition-colors duration-300"
                                style={{ fontSize: 'clamp(28px, 8vw, 42px)' }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.07 + 0.1 }}
                            >
                                {n.label}
                            </motion.button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
