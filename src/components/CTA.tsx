import { useState } from 'react'
import { ArrowRight, Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'

export default function CTA() {
    const [submitted, setSubmitted] = useState(false)
    const [form, setForm] = useState({ name: '', email: '', project: '', budget: '' })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitted(true)
    }

    return (
        <section id="contact" className="py-24 sm:py-32 bg-black border-b-4 border-black relative overflow-hidden">
            {/* BACKGROUND DOTS */}
            <div className="absolute inset-0 bg-radial-dots opacity-10 pointer-events-none" />

            {/* GIANT HOLLOW TEXT BG */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                <span className="font-black text-[16rem] text-stroke-white opacity-5 leading-none whitespace-nowrap">CHASIEN</span>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* LEFT */}
                    <div>
                        <div className="inline-block bg-neo-accent border-4 border-neo-white px-4 py-2 shadow-neo-white mb-6 -rotate-2">
                            <span className="font-black text-xs uppercase tracking-widest text-white">Get In Touch</span>
                        </div>
                        <h2 className="font-black text-5xl sm:text-7xl uppercase tracking-tighter leading-[0.88] text-neo-secondary mb-8">
                            Let's Build<br />
                            Something<br />
                            <span className="text-stroke-white">Legendary</span>
                        </h2>
                        <p className="font-bold text-base text-white/70 leading-relaxed max-w-sm border-l-4 border-neo-secondary pl-5 mb-12">
                            Ready to stop blending in? We've got 4 project slots available this quarter. Don't miss your window.
                        </p>

                        {/* CONTACT INFO */}
                        <div className="space-y-4">
                            {[
                                { icon: Mail, label: 'hello@chasien.com' },
                                { icon: Phone, label: '+1 (415) 523 8886' },
                                { icon: MapPin, label: 'San Francisco, CA' },
                            ].map(({ icon: Icon, label }, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="w-12 h-12 border-4 border-neo-secondary bg-neo-secondary/10 flex items-center justify-center shadow-[4px_4px_0px_0px_#FFD93D]">
                                        <Icon className="w-5 h-5 text-neo-secondary" strokeWidth={3} />
                                    </div>
                                    <span className="font-bold text-base text-white">{label}</span>
                                </div>
                            ))}
                        </div>

                        {/* SLOTS BADGE */}
                        <div className="mt-12 inline-flex items-center gap-3 border-4 border-neo-accent bg-neo-accent/10 px-6 py-4 shadow-[6px_6px_0px_0px_#FF6B6B] rotate-1">
                            <div className="w-3 h-3 rounded-full bg-neo-accent animate-pulse" />
                            <span className="font-black text-sm uppercase tracking-widest text-neo-accent">Only 4 Slots Left Q2 2025</span>
                        </div>
                    </div>

                    {/* RIGHT — FORM */}
                    <div className="border-4 border-neo-white bg-neo-bg shadow-neo-white">
                        <div className="bg-neo-secondary border-b-4 border-black px-8 py-6">
                            <h3 className="font-black text-xl uppercase tracking-tight">Start Your Project</h3>
                        </div>
                        {submitted ? (
                            <div className="p-10 flex flex-col items-center text-center gap-4">
                                <div className="w-20 h-20 border-4 border-black bg-neo-secondary flex items-center justify-center shadow-neo-md animate-bounce">
                                    <CheckCircle className="w-10 h-10" strokeWidth={3} />
                                </div>
                                <p className="font-black text-2xl uppercase tracking-tighter">You're In!</p>
                                <p className="font-bold text-base text-black/70 leading-relaxed">
                                    We've got your brief. Expect a reply from us within 24 hours. The fun is about to begin.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="p-8 space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block font-black text-xs uppercase tracking-widest mb-2">Your Name *</label>
                                        <input
                                            type="text"
                                            required
                                            value={form.name}
                                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                                            placeholder="Jane Smith"
                                            className="w-full h-14 px-4 border-4 border-black font-bold text-base bg-neo-bg placeholder:text-black/30 focus:bg-neo-secondary focus:shadow-neo-sm focus:outline-none transition-all duration-100"
                                        />
                                    </div>
                                    <div>
                                        <label className="block font-black text-xs uppercase tracking-widest mb-2">Email *</label>
                                        <input
                                            type="email"
                                            required
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            placeholder="jane@company.com"
                                            className="w-full h-14 px-4 border-4 border-black font-bold text-base bg-neo-bg placeholder:text-black/30 focus:bg-neo-secondary focus:shadow-neo-sm focus:outline-none transition-all duration-100"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block font-black text-xs uppercase tracking-widest mb-2">Project Type *</label>
                                    <select
                                        required
                                        value={form.project}
                                        onChange={(e) => setForm({ ...form, project: e.target.value })}
                                        className="w-full h-14 px-4 border-4 border-black font-bold text-base bg-neo-bg focus:bg-neo-secondary focus:outline-none transition-all duration-100"
                                    >
                                        <option value="">Select a service</option>
                                        <option>Web Development</option>
                                        <option>Brand & Design</option>
                                        <option>E-Commerce</option>
                                        <option>Mobile App</option>
                                        <option>SEO & Growth</option>
                                        <option>Full Package</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block font-black text-xs uppercase tracking-widest mb-2">Budget Range</label>
                                    <select
                                        value={form.budget}
                                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                                        className="w-full h-14 px-4 border-4 border-black font-bold text-base bg-neo-bg focus:bg-neo-secondary focus:outline-none transition-all duration-100"
                                    >
                                        <option value="">Choose your budget</option>
                                        <option>$5k – $10k</option>
                                        <option>$10k – $25k</option>
                                        <option>$25k – $50k</option>
                                        <option>$50k+</option>
                                    </select>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full flex items-center justify-center gap-3 h-14 bg-black text-neo-secondary border-4 border-black shadow-neo-md font-black text-base uppercase tracking-wide hover:bg-neo-accent hover:text-black hover:border-neo-accent hover:shadow-none hover:translate-x-2 hover:translate-y-2 active:translate-x-[8px] active:translate-y-[8px] active:shadow-none transition-all duration-100"
                                >
                                    Send My Brief <Send className="w-5 h-5" strokeWidth={3} />
                                </button>
                                <p className="text-xs font-bold text-center text-black/40 uppercase tracking-widest">
                                    No spam. No sales calls without consent.
                                </p>
                            </form>
                        )}
                    </div>
                </div>

                {/* BOTTOM ARROW CTA */}
                <div className="mt-20 border-t-4 border-white/20 pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <p className="font-black text-2xl text-white uppercase tracking-tighter">
                        Not ready? No problem.
                    </p>
                    <a
                        href="#work"
                        className="inline-flex items-center gap-3 px-8 py-4 border-4 border-white bg-transparent text-white font-black text-base uppercase tracking-wide hover:bg-white hover:text-black hover:shadow-neo-white hover:shadow-none transition-all duration-100"
                    >
                        Browse Our Work <ArrowRight strokeWidth={3} className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </section>
    )
}
