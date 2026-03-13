import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import config from '../wedding.config.json'

const fw = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } }

const S = {
    label: { fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: 'rgba(255,218,168,0.9)', letterSpacing: '0.18em', fontSize: 'clamp(10px, 1.4vw, 14px)', textTransform: 'uppercase', marginBottom: 16 },
    amp: { fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: '#E08030', fontSize: 'clamp(22px, 3.5vw, 36px)', margin: 0 },
    name: { fontFamily: "'Great Vibes', cursive", color: '#ffffff', lineHeight: 0.94, fontSize: 'clamp(54px, 14vw, 120px)', textShadow: '0 4px 28px rgba(80,0,20,0.5)', margin: 0 },
    date: { fontFamily: "'Cormorant Garamond', serif", color: 'rgba(255,255,255,0.92)', letterSpacing: '0.18em', fontSize: 'clamp(10px, 1.6vw, 15px)', textTransform: 'uppercase', margin: 0 },
    venue: { fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: 'rgba(255,218,168,0.82)', fontSize: 'clamp(11px, 1.5vw, 15px)', marginTop: 7 },
}

function GoldLine() {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', margin: '14px auto' }}>
            <span style={{ flex: 1, maxWidth: 80, height: 1, background: 'rgba(224,128,48,0.5)' }} />
            <span style={{ color: '#E08030', fontSize: 10 }}>✦</span>
            <span style={{ flex: 1, maxWidth: 80, height: 1, background: 'rgba(224,128,48,0.5)' }} />
        </div>
    )
}

export default function Hero() {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
    const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
    const textY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
    const fadeOut = useTransform(scrollYProgress, [0, 0.75], [1, 0])

    return (
        <section
            id="hero"
            ref={ref}
            style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
        >
            {/* parallax photo */}
            <motion.div
                style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url(${config.heroImage})`,
                    backgroundSize: 'cover', backgroundPosition: 'center',
                    y: bgY, scale: 1.14,
                }}
            />
            {/* overlay */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15,0,8,0.68) 0%, rgba(100,10,30,0.12) 45%, rgba(10,0,5,0.78) 100%)' }} />

            {/* saffron glow accent */}
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(200,80,30,0.18) 0%, transparent 70%)', pointerEvents: 'none' }} />

            {/* content */}
            <motion.div
                style={{ position: 'relative', zIndex: 10, textAlign: 'center', width: '100%', maxWidth: 920, margin: '0 auto', paddingLeft: 20, paddingRight: 20, y: textY, opacity: fadeOut }}
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } } }}
            >
                <motion.p variants={fw} transition={{ duration: 0.8 }} style={S.label}>
                    ✦ शुभ विवाह ✦
                </motion.p>

                <motion.div variants={fw} transition={{ duration: 0.6 }}><GoldLine /></motion.div>

                <motion.h1 variants={fw} transition={{ duration: 0.9 }} style={S.name}>{config.bride}</motion.h1>
                <motion.p variants={fw} transition={{ duration: 0.6 }} style={{ ...S.amp, margin: '4px 0' }}>&amp;</motion.p>
                <motion.h1 variants={fw} transition={{ duration: 0.9 }} style={S.name}>{config.groom}</motion.h1>

                <motion.div variants={fw} transition={{ duration: 0.6 }}><GoldLine /></motion.div>

                <motion.p variants={fw} transition={{ duration: 0.8 }} style={{ ...S.date, marginTop: 8 }}>
                    {config.displayDate}
                </motion.p>
                <motion.p variants={fw} transition={{ duration: 0.8 }} style={S.venue}>
                    <span style={{ display: 'inline-block', maxWidth: 640 }}>
                        {config.tagline}
                    </span>
                </motion.p>

                {/* scroll indicator */}
                <motion.div variants={fw} transition={{ duration: 0.8 }} style={{ display: 'flex', justifyContent: 'center', marginTop: 34 }}>
                    <motion.div
                        animate={{ y: [0, 9, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                        style={{ width: 26, height: 42, borderRadius: 13, border: '1.5px solid rgba(224,120,32,0.4)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 8 }}
                    >
                        <div style={{ width: 3, height: 8, background: 'rgba(224,128,48,0.6)', borderRadius: 2 }} />
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    )
}
