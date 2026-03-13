import { motion } from 'framer-motion'
import config from '../wedding.config.json'

const fadeLeft = { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0 } }
const fadeRight = { hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0 } }
const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }
const motifs = ['🪔', '🪷', '✨', '🌺']

export default function Story() {
    return (
        <section
            id="story"
            className="py-16 sm:py-24 px-4 relative overflow-hidden"
            style={{ background: 'linear-gradient(160deg, #FFF7F2 0%, #FFF0E6 42%, #FDE8DA 100%)' }}
        >
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        'radial-gradient(circle at 12% 18%, rgba(155,27,48,0.08) 0%, transparent 24%), radial-gradient(circle at 88% 24%, rgba(224,120,32,0.08) 0%, transparent 20%), radial-gradient(circle at 50% 100%, rgba(200,168,75,0.12) 0%, transparent 32%)',
                }}
            />

            <div className="max-w-5xl mx-auto relative">
                {/* heading */}
                <motion.div
                    className="text-center mb-10 sm:mb-16"
                    initial="hidden" whileInView="show"
                    viewport={{ once: true }}
                    variants={{ show: { transition: { staggerChildren: 0.15 } } }}
                >
                    <motion.p
                        variants={fadeUp}
                        transition={{ duration: 0.6 }}
                        className="font-serif italic text-gold tracking-[0.16em] sm:tracking-widest uppercase text-[11px] sm:text-sm mb-2"
                    >
                        A Journey of Love
                    </motion.p>
                    <motion.h2
                        variants={fadeUp}
                        transition={{ duration: 0.7 }}
                        className="font-script text-warm"
                        style={{ fontSize: 'clamp(36px, 11vw, 72px)', color: '#2B0A14' }}
                    >
                        Our Story
                    </motion.h2>
                    <motion.div
                        variants={fadeUp}
                        transition={{ duration: 0.6 }}
                        className="flex items-center gap-3 justify-center mt-4"
                    >
                        <span className="h-px w-16 bg-gold/40" />
                        <span className="text-crimson text-sm">🪷</span>
                        <span className="h-px w-16 bg-gold/40" />
                    </motion.div>
                </motion.div>

                <motion.div
                    className="mb-10 sm:mb-14 rounded-[28px] px-5 py-6 sm:px-7 sm:py-7 md:px-10 md:py-8 relative overflow-hidden text-center"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(255,244,236,0.98) 100%)',
                        border: '1px solid rgba(155,27,48,0.12)',
                        boxShadow: '0 16px 40px rgba(124, 35, 47, 0.07)',
                    }}
                >
                    <div
                        className="absolute inset-x-0 top-0 h-1"
                        style={{
                            background: 'linear-gradient(90deg, rgba(155,27,48,0.05), rgba(200,168,75,0.9), rgba(155,27,48,0.05))',
                        }}
                    />
                    <p className="font-serif uppercase tracking-[0.28em] text-[11px] sm:text-xs text-crimson/70 mb-2">
                        Sacred Bond · Family · Tradition
                    </p>
                    <h3
                        className="font-display leading-tight mb-3 max-w-3xl mx-auto"
                        style={{ fontSize: 'clamp(28px, 6vw, 44px)', color: '#2B0A14' }}
                    >
                        A beautiful journey leading to their forever.
                    </h3>
                    <p className="font-serif leading-relaxed text-[15px] sm:text-[17px] max-w-2xl mx-auto" style={{ color: '#6b5558' }}>
                        Each chapter reflects love, blessings, and the grace of togetherness shared with family.
                    </p>
                </motion.div>

                {/* timeline */}
                <div className="relative">
                    {/* center line */}
                    <div
                        className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden md:block"
                        style={{
                            background: 'linear-gradient(180deg, rgba(155,27,48,0) 0%, rgba(155,27,48,0.22) 15%, rgba(200,168,75,0.4) 50%, rgba(155,27,48,0.22) 85%, rgba(155,27,48,0) 100%)',
                        }}
                    />

                    {config.story.map((item, i) => {
                        const isLeft = i % 2 === 0
                        const variants = isLeft ? fadeLeft : fadeRight
                        const motif = motifs[i % motifs.length]
                        return (
                            <motion.div
                                key={item.year}
                                className={`relative mb-8 sm:mb-12 md:mb-14 flex flex-col md:flex-row items-center gap-4 sm:gap-6 ${isLeft ? 'md:flex-row-reverse' : ''}`}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, margin: '0px 0px -80px 0px' }}
                                variants={{ show: { transition: { staggerChildren: 0.12 } } }}
                            >
                                {/* year bubble (center on md) */}
                                <motion.div
                                    variants={fadeUp}
                                    transition={{ duration: 0.5 }}
                                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-14 h-14 rounded-full items-center justify-center z-10 shadow-lg"
                                    style={{
                                        background: 'radial-gradient(circle at 30% 30%, #fff2d7 0%, #e7be61 34%, #c98d2b 54%, #9B1B30 100%)',
                                        border: '4px solid rgba(255,247,242,0.95)',
                                        boxShadow: '0 12px 30px rgba(155,27,48,0.18)',
                                    }}
                                >
                                    <span className="text-lg leading-none">{motif}</span>
                                </motion.div>

                                {/* card */}
                                <motion.div
                                    variants={variants}
                                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                                    whileHover={{ y: -4 }}
                                    className="w-full md:w-[44%] rounded-[28px] p-5 sm:p-6 md:p-8 shadow-md transition-all duration-300 relative overflow-hidden"
                                    style={{
                                        background: 'linear-gradient(160deg, #ffffff 0%, #fff4ee 55%, #fde6db 100%)',
                                        border: '1px solid rgba(160,40,60,0.15)',
                                        boxShadow: '0 16px 40px rgba(124, 35, 47, 0.08)',
                                    }}
                                >
                                    <div
                                        className="absolute inset-x-0 top-0 h-1"
                                        style={{
                                            background: isLeft
                                                ? 'linear-gradient(90deg, rgba(224,120,32,0.08), rgba(224,120,32,0.85), rgba(200,168,75,0.85))'
                                                : 'linear-gradient(90deg, rgba(200,168,75,0.85), rgba(155,27,48,0.88), rgba(155,27,48,0.08))',
                                        }}
                                    />

                                    <div className="flex items-center justify-between gap-3 mb-3">
                                        <span
                                            className="inline-flex items-center rounded-full px-3 py-1 font-serif uppercase tracking-[0.18em] text-[10px] sm:text-[11px]"
                                            style={{
                                                background: 'rgba(155,27,48,0.06)',
                                                color: '#9B1B30',
                                                border: '1px solid rgba(155,27,48,0.1)',
                                            }}
                                        >
                                            {item.year}
                                        </span>
                                        <span
                                            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-base"
                                            style={{
                                                background: 'linear-gradient(135deg, rgba(245,223,163,0.9), rgba(200,168,75,0.92))',
                                                boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.55)',
                                            }}
                                        >
                                            {motif}
                                        </span>
                                    </div>

                                    <h3 className="font-display text-lg sm:text-xl md:text-2xl mb-2.5 sm:mb-3" style={{ color: '#2B0A14' }}>
                                        {item.title}
                                    </h3>
                                    <p className="font-serif text-warm/80 leading-relaxed text-[14px] sm:text-sm md:text-base" style={{ color: '#6b5558' }}>
                                        {item.text}
                                    </p>

                                    <div className="flex items-center gap-2 mt-4 pt-4" style={{ borderTop: '1px solid rgba(155,27,48,0.08)' }}>
                                        <span className="text-[11px] text-crimson/80">❖</span>
                                        <span className="font-serif italic text-[12px] sm:text-[13px]" style={{ color: '#8d7073' }}>
                                            A cherished chapter in their wedding journey
                                        </span>
                                    </div>
                                </motion.div>

                                {/* spacer for alignment */}
                                <div className="hidden md:block w-[44%]" />
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
