import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import config from '../wedding.config.json'

function pad(n) { return String(n).padStart(2, '0') }

function getTimeLeft() {
    const target = new Date(config.date).getTime()
    const now = Date.now()
    const diff = Math.max(0, target - now)
    return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
    }
}

function Unit({ value, label }) {
    return (
        <div className="flex flex-col items-center">
            <div
                className="relative flex items-center justify-center rounded-2xl shadow-lg overflow-hidden"
                style={{
                    width: 'clamp(62px, 20vw, 100px)',
                    height: 'clamp(62px, 20vw, 100px)',
                    background: 'linear-gradient(160deg, rgba(255,255,255,0.06) 0%, rgba(160,30,55,0.08) 100%)',
                    border: '1px solid rgba(160,30,55,0.28)',
                }}
            >
                <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                        key={value}
                        className="font-display font-light text-white absolute"
                        style={{ fontSize: 'clamp(24px, 6.8vw, 44px)' }}
                        initial={{ y: -24, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 24, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                    >
                        {pad(value)}
                    </motion.span>
                </AnimatePresence>
            </div>
            <p className="mt-1.5 font-serif uppercase tracking-widest text-gold text-[10px] sm:text-xs">{label}</p>
        </div>
    )
}

export default function Countdown() {
    const [time, setTime] = useState(getTimeLeft)

    useEffect(() => {
        const id = setInterval(() => setTime(getTimeLeft()), 1000)
        return () => clearInterval(id)
    }, [])

    return (
        <section
            id="countdown"
            className="py-16 sm:py-20 px-4 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #150010 0%, #220818 50%, #1a0408 100%)' }}
        >
            {/* decorative circle */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                    className="w-[500px] h-[500px] rounded-full opacity-10"
                    style={{ border: '1px solid rgba(160,30,55,0.35)' }}
                />
            </div>

            <div className="max-w-3xl mx-auto text-center relative">
                {/* label */}
                <motion.p
                    className="font-serif italic text-gold tracking-widest uppercase text-sm mb-2"
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                >
                    Every moment brings us closer
                </motion.p>
                <motion.h2
                    className="font-script text-white mb-7"
                    style={{ fontSize: 'clamp(34px, 9vw, 60px)' }}
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
                >
                    Countdown to Our Day
                </motion.h2>

                <motion.div
                    className="grid grid-cols-2 sm:flex items-start justify-center gap-4 sm:gap-5 md:gap-8 max-w-xs sm:max-w-none mx-auto"
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <Unit value={time.days} label="Days" />
                    <span className="hidden sm:inline font-display text-gold/50 mt-3" style={{ fontSize: 'clamp(24px, 6vw, 40px)' }}>:</span>
                    <Unit value={time.hours} label="Hours" />
                    <span className="hidden sm:inline font-display text-gold/50 mt-3" style={{ fontSize: 'clamp(24px, 6vw, 40px)' }}>:</span>
                    <Unit value={time.minutes} label="Minutes" />
                    <span className="hidden sm:inline font-display text-gold/50 mt-3" style={{ fontSize: 'clamp(24px, 6vw, 40px)' }}>:</span>
                    <Unit value={time.seconds} label="Seconds" />
                </motion.div>

                <motion.p
                    className="mt-8 font-serif italic text-white/50 text-sm"
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                    viewport={{ once: true }} transition={{ delay: 0.4 }}
                >
                    {config.displayDate} · {config.venue}
                </motion.p>
            </div>
        </section>
    )
}
