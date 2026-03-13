import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import config from '../wedding.config.json'

/*
    Full-screen envelope:
    The entire viewport is the envelope face.
    4 triangular panels meet at center where the wax seal sits.
    ┌──────────────┐
    │    TOP ▽     │  ← rotates open (rotateX)
    │  ╲    |    ╱ │
    │ L  ╲  ✦  ╱ R │  ← left/right slide away
    │     ╲ | ╱    │
    │      BOTTOM  │  ← slides down
    └──────────────┘
*/

export default function EnvelopeAnimation({ onOpen }) {
    const [phase, setPhase] = useState('idle')
    // idle → cracking → flap-open → split → (calls onOpen)

    const handleClick = () => {
        if (phase !== 'idle') return
        setPhase('cracking')
        setTimeout(() => setPhase('flap-open'), 700)
        setTimeout(() => setPhase('split'), 2350)
        setTimeout(onOpen, 3900)
    }

    const isFlapping = phase === 'flap-open' || phase === 'split'
    const isSplit = phase === 'split'
    const sealGone = phase !== 'idle'

    return (
        <div
            className="fixed inset-0 z-50 overflow-hidden"
            style={{ perspective: '1400px' }}
        >

            {/* ── Left wing ── */}
            <motion.div
                className="absolute inset-0"
                style={{
                    clipPath: 'polygon(0 0, 0 100%, 50% 50%)',
                    background: 'linear-gradient(140deg, #e8e3dc 0%, #d8d0c6 100%)',
                    zIndex: 3,
                }}
                animate={isSplit ? { x: '-105%' } : { x: 0 }}
                transition={{ duration: 1.1, ease: [0.36, 0.02, 0.18, 1], delay: 0.08 }}
            />

            {/* ── Right wing ── */}
            <motion.div
                className="absolute inset-0"
                style={{
                    clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)',
                    background: 'linear-gradient(220deg, #f4f0ea 0%, #e5dcce 100%)',
                    zIndex: 3,
                }}
                animate={isSplit ? { x: '105%' } : { x: 0 }}
                transition={{ duration: 1.1, ease: [0.36, 0.02, 0.18, 1], delay: 0.08 }}
            />

            {/* ── Bottom flap ── */}
            <motion.div
                className="absolute inset-0"
                style={{
                    clipPath: 'polygon(0 100%, 50% 50%, 100% 100%)',
                    background: 'linear-gradient(0deg, #ddd5c8 0%, #ede7de 100%)',
                    zIndex: 3,
                }}
                animate={isSplit ? { y: '105%' } : { y: 0 }}
                transition={{ duration: 1.1, ease: [0.36, 0.02, 0.18, 1], delay: 0.08 }}
            />

            {/* ── Top flap — opens with 3-D rotateX ── */}
            <motion.div
                className="absolute inset-x-0 top-0"
                style={{
                    height: '100%',
                    clipPath: 'polygon(0 0, 100% 0, 50% 50%)',
                    background: 'linear-gradient(175deg, #ffffff 0%, #ede5d8 100%)',
                    transformOrigin: 'top center',
                    transformStyle: 'preserve-3d',
                    zIndex: 5,
                }}
                animate={
                    isSplit
                        ? { rotateX: -186, opacity: 0 }
                        : isFlapping
                            ? { rotateX: -184 }
                            : { rotateX: 0 }
                }
                transition={{
                    rotateX: { duration: 1.55, ease: [0.18, 0.92, 0.16, 1] },
                    opacity: { duration: 0.55, delay: 0.2 },
                }}
            />

            {/* ── Fold lines (decorative) ── */}
            {!isSplit && (
                <svg
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    style={{ zIndex: 4 }}
                    preserveAspectRatio="none"
                >
                    <line x1="0" y1="0" x2="50%" y2="50%" stroke="rgba(0,0,0,0.055)" strokeWidth="1.2" />
                    <line x1="100%" y1="0" x2="50%" y2="50%" stroke="rgba(0,0,0,0.055)" strokeWidth="1.2" />
                    <line x1="0" y1="100%" x2="50%" y2="50%" stroke="rgba(0,0,0,0.055)" strokeWidth="1.2" />
                    <line x1="100%" y1="100%" x2="50%" y2="50%" stroke="rgba(0,0,0,0.055)" strokeWidth="1.2" />
                </svg>
            )}

            {/* ── Wax Seal ── */}
            <motion.button
                onClick={handleClick}
                disabled={phase !== 'idle'}
                aria-label="Open invitation"
                className="absolute font-script flex items-center justify-center rounded-full select-none focus:outline-none"
                style={{
                    left: '50%',
                    top: '50%',
                    width: 'clamp(80px, 10vw, 118px)',
                    height: 'clamp(80px, 10vw, 118px)',
                    fontSize: 'clamp(18px, 2.6vw, 30px)',
                    letterSpacing: '0.02em',
                    color: '#6b3e05',
                    background:
                        'radial-gradient(circle at 33% 25%, rgba(255,250,190,0.96) 0%, rgba(230,170,44,0.95) 38%, rgba(176,106,10,0.98) 76%)',
                    boxShadow:
                        '0 0 0 5px rgba(195,155,42,0.2), 0 12px 36px rgba(85,48,2,0.55), inset 0 -5px 14px rgba(105,58,2,0.3), inset 0 4px 10px rgba(255,240,145,0.38)',
                    zIndex: 10,
                    cursor: phase === 'idle' ? 'pointer' : 'default',
                    animation: phase === 'idle' ? 'sealPulse 3s ease-in-out infinite' : 'none',
                }}
                initial={{ x: '-50%', y: '-50%' }}
                animate={
                    phase === 'cracking'
                        ? { scale: [1, 1.2, 0.86, 1.1, 0.95, 1], rotate: [0, -7, 6, -3, 2, 0], x: '-50%', y: '-50%' }
                        : sealGone
                            ? { opacity: 0, scale: 0.45, x: '-50%', y: '-50%' }
                            : { opacity: 1, scale: 1, x: '-50%', y: '-50%' }
                }
                transition={{ duration: phase === 'cracking' ? 0.7 : 0.55 }}
                whileHover={phase === 'idle' ? { scale: 1.07, x: '-50%', y: '-50%' } : {}}
            >
                {config.monogram.replace(' & ', '')}
            </motion.button>

            {/* ── Monogram text below envelope ── */}
            <motion.div
                className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-1 pointer-events-none"
                style={{ zIndex: 10 }}
                animate={sealGone ? { opacity: 0, y: 5 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <p
                    className="font-script select-none"
                    style={{
                        fontSize: 'clamp(22px, 4vw, 34px)',
                        color: 'rgba(110, 80, 30, 0.55)',
                        animation: phase === 'idle' ? 'float 4.5s ease-in-out infinite' : 'none',
                    }}
                >
                    {config.bride} &amp; {config.groom}
                </p>
                <p
                    className="font-serif italic select-none"
                    style={{
                        fontSize: 'clamp(12px, 1.6vw, 15px)',
                        color: 'rgba(100, 70, 20, 0.42)',
                        letterSpacing: '0.08em',
                    }}
                >
                    Tap the wax seal to open
                </p>
            </motion.div>
        </div>
    )
}
