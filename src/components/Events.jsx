import { motion } from 'framer-motion'
import config from '../wedding.config.json'

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }

function EventCard({ event, index }) {
    return (
        <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, boxShadow: '0 24px 48px rgba(0,0,0,0.12)' }}
            className="relative rounded-[28px] p-5 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-5 transition-all duration-300 overflow-hidden h-full"
            style={{
                background: 'linear-gradient(160deg, #ffffff 0%, #FFF4EC 100%)',
                border: '1px solid rgba(160,40,60,0.18)',
                boxShadow: '0 16px 40px rgba(124, 35, 47, 0.08)',
            }}
        >
            <div
                className="absolute inset-x-0 top-0 h-1"
                style={{
                    background: index % 2 === 0
                        ? 'linear-gradient(90deg, rgba(224,120,32,0.08), rgba(224,120,32,0.9), rgba(200,168,75,0.85))'
                        : 'linear-gradient(90deg, rgba(200,168,75,0.85), rgba(155,27,48,0.9), rgba(155,27,48,0.08))',
                }}
            />

            {/* decorative corner */}
            <div className="absolute top-0 right-0 w-20 h-20 opacity-5"
                style={{ background: 'radial-gradient(circle at 100% 0%, #9B1B30, transparent 70%)' }} />

            <div className="flex items-start justify-between gap-3">
                <div
                    className="inline-flex items-center rounded-full px-3 py-1.5 font-serif uppercase tracking-[0.18em] text-[10px] sm:text-[11px]"
                    style={{
                        background: 'rgba(155,27,48,0.06)',
                        color: '#9B1B30',
                        border: '1px solid rgba(155,27,48,0.1)',
                    }}
                >
                    Event {String(index + 1).padStart(2, '0')}
                </div>

                <div className="font-serif text-right leading-tight">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-gold">Date</p>
                    <p className="text-[13px] sm:text-sm" style={{ color: '#6d5659' }}>{event.date}</p>
                </div>
            </div>

            {/* icon */}
            <div className="flex items-center gap-4">
                <div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-xl sm:text-2xl shadow-md shrink-0"
                    style={{ background: 'linear-gradient(135deg, #f5dfa3 0%, #c8a84b 50%, #9B1B30 100%)' }}
                >
                    {event.icon}
                </div>

                <div>
                    <h3 className="font-display text-xl sm:text-2xl md:text-[30px] font-medium leading-tight" style={{ color: '#2B0A14' }}>
                        {event.name}
                    </h3>
                    <p className="font-serif italic text-[13px] sm:text-sm mt-1" style={{ color: '#8d7073' }}>
                        {event.time}
                    </p>
                </div>
            </div>

            {/* details */}
            <div className="space-y-2 font-serif">
                <div className="flex items-center gap-2 text-[13px] sm:text-sm" style={{ color: '#7a6c6e' }}>
                    <span className="text-gold">📅</span>
                    <span>{event.date}</span>
                </div>
                <div className="flex items-start gap-2 text-[13px] sm:text-sm" style={{ color: '#7a6c6e' }}>
                    <span className="text-gold mt-0.5">📍</span>
                    <span>{event.location}</span>
                </div>
            </div>

            {/* ornament line */}
            <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(155,27,48,0.4), rgba(200,168,75,0.3), rgba(155,27,48,0.4), transparent)' }} />

            <p className="font-serif italic text-[13px] sm:text-sm leading-relaxed" style={{ color: '#9a8c8e' }}>
                {event.description}
            </p>

            <div className="mt-auto pt-2 flex items-center gap-2">
                <span className="text-crimson/80 text-xs">🪷</span>
                <span className="font-serif text-[12px] sm:text-[13px] italic" style={{ color: '#8d7073' }}>
                    With family blessings and joyful celebration
                </span>
            </div>
        </motion.div>
    )
}

export default function Events() {
    return (
        <section
            id="events"
            className="py-16 sm:py-24 px-4 relative overflow-hidden"
            style={{ background: 'linear-gradient(160deg, #FFF8F0 0%, #FFF0E8 100%)' }}
        >
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        'radial-gradient(circle at 10% 20%, rgba(155,27,48,0.08) 0%, transparent 22%), radial-gradient(circle at 90% 25%, rgba(224,120,32,0.08) 0%, transparent 20%), radial-gradient(circle at 50% 100%, rgba(200,168,75,0.1) 0%, transparent 30%)',
                }}
            />

            <div className="max-w-6xl mx-auto relative">
                {/* heading */}
                <motion.div
                    className="text-center mb-10 sm:mb-14"
                    initial="hidden" whileInView="show"
                    viewport={{ once: true }}
                    variants={{ show: { transition: { staggerChildren: 0.15 } } }}
                >
                    <motion.p
                        variants={fadeUp} transition={{ duration: 0.6 }}
                        className="font-serif italic text-gold tracking-[0.16em] sm:tracking-widest uppercase text-[11px] sm:text-sm mb-2"
                    >
                        Wedding Details
                    </motion.p>
                    <motion.h2
                        variants={fadeUp} transition={{ duration: 0.7 }}
                        className="font-script"
                        style={{ fontSize: 'clamp(36px, 11vw, 72px)', color: '#2B0A14' }}
                    >
                        Events Timeline
                    </motion.h2>
                    <motion.div
                        variants={fadeUp} transition={{ duration: 0.6 }}
                        className="flex items-center gap-3 justify-center mt-4"
                    >
                        <span className="h-px w-16 bg-gold/40" />
                        <span className="text-crimson text-sm">🪷</span>
                        <span className="h-px w-16 bg-gold/40" />
                    </motion.div>
                </motion.div>

                <motion.div
                    className="mb-8 sm:mb-10 max-w-3xl mx-auto text-center"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    transition={{ duration: 0.7, delay: 0.08 }}
                >
                    <p className="font-serif text-[15px] sm:text-[17px] leading-relaxed" style={{ color: '#7a6668' }}>
                        A graceful celebration of sacred vows and a joyful reception, arranged in a cleaner timeline that fills the section with balance.
                    </p>
                </motion.div>

                {/* cards */}
                <div className="relative">
                    <div
                        className="hidden md:block absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px"
                        style={{
                            background: 'linear-gradient(90deg, rgba(155,27,48,0.08), rgba(200,168,75,0.45), rgba(155,27,48,0.08))',
                        }}
                    />

                    <motion.div
                        className="grid md:grid-cols-2 gap-5 sm:gap-6 md:gap-8 items-stretch"
                        initial="hidden" whileInView="show"
                        viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
                    >
                        {config.events.map((ev, i) => (
                            <EventCard key={ev.id} event={ev} index={i} />
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
