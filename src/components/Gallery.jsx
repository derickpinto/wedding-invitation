import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import config from '../wedding.config.json'

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }

export default function Gallery() {
    const [selected, setSelected] = useState(null)

    const closeOnBg = (e) => {
        if (e.target === e.currentTarget) setSelected(null)
    }

    return (
        <section id="gallery" className="py-16 sm:py-24 px-4" style={{ background: 'linear-gradient(160deg, #FFF8F0 0%, #FFF0E8 100%)' }}>
            <div className="max-w-6xl mx-auto">
                {/* heading */}
                <motion.div
                    className="text-center mb-10 sm:mb-12"
                    initial="hidden" whileInView="show"
                    viewport={{ once: true }}
                    variants={{ show: { transition: { staggerChildren: 0.15 } } }}
                >
                    <motion.p variants={fadeUp} transition={{ duration: 0.6 }}
                        className="font-serif italic text-gold tracking-[0.16em] sm:tracking-widest uppercase text-[11px] sm:text-sm mb-2">
                        Glimpses of our story
                    </motion.p>
                    <motion.h2 variants={fadeUp} transition={{ duration: 0.7 }}
                        className="font-script"
                        style={{ fontSize: 'clamp(36px, 11vw, 72px)', color: '#2B0A14' }}>
                        Photo Gallery
                    </motion.h2>
                    <motion.div variants={fadeUp} transition={{ duration: 0.6 }}
                        className="flex items-center gap-3 justify-center mt-4">
                        <span className="h-px w-16 bg-gold/40" />
                        <span className="text-crimson text-sm">🪷</span>
                        <span className="h-px w-16 bg-gold/40" />
                    </motion.div>
                </motion.div>

                {/* grid */}
                <motion.div
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 md:gap-4"
                    initial="hidden" whileInView="show"
                    viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                    variants={{ show: { transition: { staggerChildren: 0.07 } } }}
                >
                    {config.gallery.map((img, i) => (
                        <motion.button
                            key={img.id}
                            variants={fadeUp}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ scale: 1.03 }}
                            className={`relative overflow-hidden rounded-xl shadow-md cursor-pointer focus:outline-none ${i === 0 || i === 5 ? 'row-span-2' : ''
                                }`}
                            style={{ aspectRatio: i === 0 || i === 5 ? '3/4' : '1/1' }}
                            onClick={() => setSelected(img)}
                            aria-label={`View ${img.alt}`}
                        >
                            <motion.img
                                src={img.src}
                                alt={img.alt}
                                loading="lazy"
                                className="w-full h-full object-cover"
                                whileHover={{ scale: 1.08 }}
                                transition={{ duration: 0.5 }}
                            />
                            {/* hover overlay */}
                            <motion.div
                                className="absolute inset-0 flex items-center justify-center"
                                style={{ background: 'rgba(0,0,0,0)' }}
                                whileHover={{ background: 'rgba(0,0,0,0.25)' }}
                                transition={{ duration: 0.3 }}
                            >
                                <motion.span
                                    className="text-white text-3xl opacity-0"
                                    whileHover={{ opacity: 1 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    🔍
                                </motion.span>
                            </motion.div>
                        </motion.button>
                    ))}
                </motion.div>
            </div>

            {/* ── Lightbox ── */}
            <AnimatePresence>
                {selected && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(6px)' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        onClick={closeOnBg}
                    >
                        <motion.div
                            className="relative max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl"
                            initial={{ scale: 0.88, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.88, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <img
                                src={selected.src.replace('w=800', 'w=1400')}
                                alt={selected.alt}
                                className="w-full h-full object-contain max-h-[82vh] sm:max-h-[85vh]"
                            />
                        </motion.div>

                        <motion.button
                            className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white text-base sm:text-lg font-light shadow-lg"
                            style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}
                            whileHover={{ scale: 1.1, background: 'rgba(255,255,255,0.25)' }}
                            onClick={() => setSelected(null)}
                            aria-label="Close"
                        >
                            ✕
                        </motion.button>

                        {/* prev / next */}
                        {config.gallery.length > 1 && (
                            <>
                                <motion.button
                                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-white shadow-lg"
                                    style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}
                                    whileHover={{ scale: 1.1, x: -2 }}
                                    onClick={() => {
                                        const idx = config.gallery.findIndex(g => g.id === selected.id)
                                        setSelected(config.gallery[(idx - 1 + config.gallery.length) % config.gallery.length])
                                    }}
                                >
                                    ‹
                                </motion.button>
                                <motion.button
                                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-white shadow-lg"
                                    style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}
                                    whileHover={{ scale: 1.1, x: 2 }}
                                    onClick={() => {
                                        const idx = config.gallery.findIndex(g => g.id === selected.id)
                                        setSelected(config.gallery[(idx + 1) % config.gallery.length])
                                    }}
                                >
                                    ›
                                </motion.button>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}
