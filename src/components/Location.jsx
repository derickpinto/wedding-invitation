import { motion } from 'framer-motion'
import config from '../wedding.config.json'

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }

export default function Location() {
    return (
        <section
            id="location"
            className="py-16 sm:py-24 px-4"
            style={{ background: 'linear-gradient(160deg, #150010 0%, #220818 50%, #1a0408 100%)' }}
        >
            <div className="max-w-5xl mx-auto">
                {/* heading */}
                <motion.div
                    className="text-center mb-9 sm:mb-12"
                    initial="hidden" whileInView="show"
                    viewport={{ once: true }}
                    variants={{ show: { transition: { staggerChildren: 0.15 } } }}
                >
                    <motion.p variants={fadeUp} transition={{ duration: 0.6 }}
                        className="font-serif italic text-gold tracking-[0.16em] sm:tracking-widest uppercase text-[11px] sm:text-sm mb-2">
                        Wedding Venues
                    </motion.p>
                    <motion.h2 variants={fadeUp} transition={{ duration: 0.7 }}
                        className="font-script text-white"
                        style={{ fontSize: 'clamp(36px, 11vw, 72px)' }}>
                        Venues
                    </motion.h2>
                    <motion.div variants={fadeUp} transition={{ duration: 0.6 }}
                        className="flex items-center gap-3 justify-center mt-4">
                        <span className="h-px w-16 bg-gold/40" />
                        <span className="text-crimson text-sm">🪷</span>
                        <span className="h-px w-16 bg-gold/40" />
                    </motion.div>
                </motion.div>

                <div className="grid md:grid-cols-5 gap-6 sm:gap-8 md:gap-10 items-start">
                    {/* info panel */}
                    <motion.div
                        className="md:col-span-2 space-y-4 sm:space-y-6"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                        {/* venue card */}
                        <div
                            className="rounded-2xl p-4 sm:p-6 space-y-4"
                            style={{
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(200,168,75,0.2)',
                            }}
                        >
                            <div>
                                <p className="font-serif uppercase tracking-widest text-gold text-xs mb-1">Muhurtham</p>
                                <h3 className="font-display text-lg sm:text-xl text-white">Arkula</h3>
                                <p className="font-serif italic text-white/50 text-sm mt-1">29 April 2026</p>
                            </div>

                            <div className="h-px" style={{ background: 'rgba(200,168,75,0.15)' }} />

                            <div>
                                <p className="font-serif uppercase tracking-widest text-gold text-xs mb-1">Reception</p>
                                <h3 className="font-display text-lg text-white">Cordel Church Hall Kulshekar</h3>
                                <p className="font-serif italic text-white/50 text-sm mt-1">3 May 2026</p>
                            </div>

                            <div className="h-px" style={{ background: 'rgba(200,168,75,0.15)' }} />

                            <div>
                                <p className="font-serif uppercase tracking-widest text-gold text-xs mb-2">Karthik &amp; Subhiksha</p>
                                <p className="font-serif text-[13px] sm:text-sm text-white/70">
                                    Thank you for being part of our celebration of love.
                                </p>
                            </div>
                        </div>

                        <a
                            href={config.mapsLink}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <motion.div
                                className="flex items-center justify-center gap-2 py-3 rounded-xl font-serif tracking-wider text-[13px] sm:text-sm cursor-pointer"
                                style={{
                                    background: 'linear-gradient(135deg, #e8d5a3, #c8a84b)',
                                    color: '#3a2b2c',
                                }}
                                whileHover={{ y: -2, boxShadow: '0 8px 24px rgba(200,168,75,0.35)' }}
                                whileTap={{ scale: 0.97 }}
                            >
                                📍 Open in Maps
                            </motion.div>
                        </a>
                    </motion.div>

                    {/* map */}
                    <motion.div
                        className="md:col-span-3 rounded-2xl overflow-hidden shadow-2xl"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        style={{ border: '1px solid rgba(200,168,75,0.2)' }}
                    >
                        <iframe
                            title="Wedding venue location"
                            src={config.mapsEmbedUrl}
                            width="100%"
                            height="330"
                            style={{ border: 0, display: 'block', filter: 'saturate(0.7) brightness(0.9)' }}
                            allowFullScreen
                            loading="lazy"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
