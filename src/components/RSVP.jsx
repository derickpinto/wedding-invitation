import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const inputClass =
    'w-full font-serif text-[14px] sm:text-sm px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl outline-none transition-all duration-300 ' +
    'bg-white border border-gold/20 focus:border-gold/60 focus:ring-2 focus:ring-gold/15 ' +
    'placeholder:text-warm/35 text-warm'

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

export default function RSVP() {
    const [form, setForm] = useState({ name: '', guests: '1', attending: '', message: '' })
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(false)

    const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        setTimeout(() => { setLoading(false); setSubmitted(true) }, 1200)
    }

    return (
        <section
            id="rsvp"
            className="py-16 sm:py-24 px-4"
            style={{ background: 'linear-gradient(160deg, #FFF5EF 0%, #FFF0E8 100%)' }}
        >
            <div className="max-w-xl mx-auto">
                {/* heading */}
                <motion.div
                    className="text-center mb-8 sm:mb-10"
                    initial="hidden" whileInView="show"
                    viewport={{ once: true }}
                    variants={{ show: { transition: { staggerChildren: 0.15 } } }}
                >
                    <motion.p variants={fadeUp} transition={{ duration: 0.6 }}
                        className="font-serif italic text-gold tracking-[0.16em] sm:tracking-widest uppercase text-[11px] sm:text-sm mb-2">
                        Kindly reply by 15 April 2026
                    </motion.p>
                    <motion.h2 variants={fadeUp} transition={{ duration: 0.7 }}
                        className="font-script"
                        style={{ fontSize: 'clamp(36px, 11vw, 72px)', color: '#2B0A14' }}>
                        RSVP
                    </motion.h2>
                    <motion.div variants={fadeUp} transition={{ duration: 0.6 }}
                        className="flex items-center gap-3 justify-center mt-4">
                        <span className="h-px w-16 bg-gold/40" />
                        <span className="text-crimson text-sm">🪷</span>
                        <span className="h-px w-16 bg-gold/40" />
                    </motion.div>
                </motion.div>

                {/* card */}
                <motion.div
                    className="rounded-2xl p-5 sm:p-7 md:p-10 shadow-xl"
                    style={{ background: '#ffffff', border: '1px solid rgba(200,168,75,0.2)' }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                    <AnimatePresence mode="wait">
                        {submitted ? (
                            <motion.div
                                key="success"
                                className="text-center py-8"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <motion.div
                                    className="w-16 h-16 rounded-full flex items-center justify-center text-3xl mx-auto mb-5 shadow-lg"
                                    style={{ background: 'linear-gradient(135deg, #f5dfa3, #c8a84b 40%, #9B1B30)' }}
                                    animate={{ scale: [0.5, 1.15, 1] }}
                                    transition={{ duration: 0.6 }}
                                >
                                    ✓
                                </motion.div>
                                <h3 className="font-script mb-2" style={{ fontSize: 'clamp(30px, 10vw, 40px)', color: '#3a2b2c' }}>
                                    Thank you, {form.name}!
                                </h3>
                                <p className="font-serif italic text-warm/70 text-sm">
                                    {form.attending === 'yes'
                                        ? "We can't wait to celebrate with you. See you on the day! 🥂"
                                        : 'We will miss you dearly and will be thinking of you. 💛'}
                                </p>
                            </motion.div>
                        ) : (
                            <motion.form
                                key="form"
                                onSubmit={handleSubmit}
                                className="space-y-4 sm:space-y-5"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                {/* name */}
                                <div>
                                    <label className="block font-serif text-xs uppercase tracking-widest mb-2" style={{ color: '#9a8c8e' }}>
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Your name"
                                        value={form.name}
                                        onChange={e => set('name', e.target.value)}
                                        className={inputClass}
                                    />
                                </div>

                                {/* guests */}
                                <div>
                                    <label className="block font-serif text-xs uppercase tracking-widest mb-2" style={{ color: '#9a8c8e' }}>
                                        Number of Guests *
                                    </label>
                                    <select
                                        required
                                        value={form.guests}
                                        onChange={e => set('guests', e.target.value)}
                                        className={inputClass}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        {[1, 2, 3, 4, 5, 6].map(n => (
                                            <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* attending */}
                                <div>
                                    <label className="block font-serif text-xs uppercase tracking-widest mb-3" style={{ color: '#9a8c8e' }}>
                                        Will you attend? *
                                    </label>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                                        {['yes', 'no'].map(v => (
                                            <button
                                                key={v}
                                                type="button"
                                                onClick={() => set('attending', v)}
                                                className="py-2.5 sm:py-3 px-3 rounded-xl font-serif tracking-wide text-[13px] sm:text-sm transition-all duration-300 border text-left sm:text-center"
                                                style={{
                                                    borderColor: form.attending === v ? '#c8a84b' : 'rgba(200,168,75,0.22)',
                                                    background: form.attending === v
                                                        ? 'linear-gradient(135deg, #e8d5a3, #c8a84b)'
                                                        : '#ffffff',
                                                    color: form.attending === v ? '#3a2b2c' : '#9a8c8e',
                                                    fontWeight: form.attending === v ? 600 : 400,
                                                }}
                                            >
                                                {v === 'yes' ? '✓ Joyfully accepts' : '✗ Regretfully declines'}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* message */}
                                <div>
                                    <label className="block font-serif text-xs uppercase tracking-widest mb-2" style={{ color: '#9a8c8e' }}>
                                        Message (optional)
                                    </label>
                                    <textarea
                                        rows={3}
                                        placeholder="Leave a note for the couple…"
                                        value={form.message}
                                        onChange={e => set('message', e.target.value)}
                                        className={inputClass}
                                        style={{ resize: 'none' }}
                                    />
                                </div>

                                {/* submit */}
                                <motion.button
                                    type="submit"
                                    disabled={!form.name || !form.attending || loading}
                                    className="w-full py-3.5 sm:py-4 rounded-xl font-serif tracking-[0.14em] sm:tracking-widest uppercase text-[12px] sm:text-sm font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    style={{
                                        background: 'linear-gradient(135deg, #e8d5a3, #c8a84b)',
                                        color: '#3a2b2c',
                                        border: 'none',
                                    }}
                                    whileHover={!loading && form.name && form.attending ? { y: -2, boxShadow: '0 8px 24px rgba(200,168,75,0.4)' } : {}}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    {loading ? (
                                        <motion.span
                                            animate={{ opacity: [1, 0.4, 1] }}
                                            transition={{ repeat: Infinity, duration: 1 }}
                                        >
                                            Sending…
                                        </motion.span>
                                    ) : (
                                        'Send RSVP'
                                    )}
                                </motion.button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    )
}
