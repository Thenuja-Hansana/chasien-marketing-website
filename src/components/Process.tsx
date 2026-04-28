const steps = [
    {
        num: '01',
        title: 'Discovery & Strategy',
        desc: 'We dig deep into your brand, goals, and competition. No cookie-cutter solutions — every project starts with a tailored roadmap.',
        color: 'bg-neo-accent',
    },
    {
        num: '02',
        title: 'Design & Prototype',
        desc: 'High-fidelity mockups, interactive prototypes, and a design system built for scale. You see it before we build it.',
        color: 'bg-neo-secondary',
    },
    {
        num: '03',
        title: 'Build & Develop',
        desc: 'Clean code, modern frameworks, and zero compromises on performance. We build fast, test thoroughly, and ship with confidence.',
        color: 'bg-neo-muted',
    },
    {
        num: '04',
        title: 'Launch & Grow',
        desc: 'Go live with a bang. Post-launch support, analytics setup, SEO optimization, and ongoing growth strategy included.',
        color: 'bg-neo-bg',
    },
]

export default function Process() {
    return (
        <section id="process" className="py-24 sm:py-32 bg-neo-muted border-b-4 border-black relative overflow-hidden">
            {/* BACKGROUND TEXT */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                <span className="font-black text-[18rem] text-black opacity-[0.04] leading-none">HOW</span>
            </div>
            <div className="absolute inset-0 bg-dots opacity-10 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                {/* HEADER */}
                <div className="text-center mb-16">
                    <div className="inline-block bg-black border-4 border-black px-4 py-2 shadow-neo-sm mb-4 rotate-1">
                        <span className="font-black text-xs uppercase tracking-widest text-neo-secondary">The Process</span>
                    </div>
                    <h2 className="font-black text-5xl sm:text-7xl uppercase tracking-tighter leading-[0.88]">
                        How We<br />
                        <span className="text-stroke">Work</span>
                    </h2>
                </div>

                {/* STEPS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t-4 border-l-4 border-black">
                    {steps.map(({ num, title, desc, color }, i) => (
                        <div
                            key={i}
                            className={`${color} border-r-4 border-b-4 border-black p-8 group hover:-translate-y-2 hover:shadow-neo-lg transition-all duration-200`}
                        >
                            {/* NUMBER */}
                            <div className="font-black text-7xl leading-none tracking-tighter text-stroke mb-6">
                                {num}
                            </div>
                            {/* TITLE */}
                            <h3 className="font-black text-xl uppercase tracking-tight mb-4 leading-tight">{title}</h3>
                            {/* DESC */}
                            <p className="font-bold text-sm leading-relaxed text-black/70">{desc}</p>
                            {/* CONNECTOR */}
                            {i < steps.length - 1 && (
                                <div className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 z-20 text-2xl font-black">
                                    →
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* BOTTOM CTA */}
                <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 border-4 border-black bg-black p-8 shadow-neo-xl -rotate-1">
                    <div>
                        <p className="font-black text-2xl sm:text-3xl uppercase text-neo-secondary tracking-tighter">Ready to start?</p>
                        <p className="font-bold text-sm text-neo-secondary/60 mt-1">Average project timeline: 4–8 weeks</p>
                    </div>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-neo-secondary border-4 border-neo-secondary shadow-neo-white font-black text-base uppercase tracking-wide hover:bg-neo-accent hover:border-neo-accent hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all duration-100 whitespace-nowrap"
                    >
                        Kick Off Your Project →
                    </a>
                </div>
            </div>
        </section>
    )
}
