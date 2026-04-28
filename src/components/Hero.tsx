import { ArrowRight, Star, Zap, TrendingUp, Award } from 'lucide-react'

const floatingStats = [
    { label: 'Projects', value: '120+', color: 'bg-neo-accent', rotate: 'rotate-3' },
    { label: 'Clients', value: '80+', color: 'bg-neo-secondary', rotate: '-rotate-2' },
    { label: 'Awards', value: '14', color: 'bg-neo-muted', rotate: 'rotate-1' },
]

export default function Hero() {
    return (
        <section className="relative min-h-screen bg-neo-bg flex items-center overflow-hidden pt-20 bg-grid">
            {/* NOISE OVERLAY */}
            <div className="absolute inset-0 bg-noise pointer-events-none" />

            {/* DECORATIVE BIG NUMBER */}
            <span className="absolute right-0 top-1/2 -translate-y-1/2 font-black text-[20rem] text-black opacity-[0.04] select-none pointer-events-none leading-none pr-0">
                WEB
            </span>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full py-16 sm:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12 items-center">

                    {/* LEFT — HEADLINE */}
                    <div>
                        {/* BADGE */}
                        <div className="inline-flex items-center gap-2 bg-neo-secondary border-4 border-black px-4 py-2 shadow-neo-sm mb-8 -rotate-1">
                            <Zap className="w-4 h-4" strokeWidth={4} fill="black" />
                            <span className="font-black text-xs uppercase tracking-widest">Digital Agency Est. 2019</span>
                        </div>

                        {/* BIG HEADLINE */}
                        <h1 className="font-black leading-[0.88] tracking-tighter mb-6">
                            <span className="block text-5xl sm:text-7xl lg:text-8xl uppercase text-black">
                                We Build
                            </span>
                            <span className="block text-5xl sm:text-7xl lg:text-8xl uppercase text-stroke">
                                Bold&nbsp;Web
                            </span>
                            <span className="block text-5xl sm:text-7xl lg:text-8xl uppercase">
                                <span className="inline-block bg-neo-accent border-4 border-black px-4 shadow-neo-md rotate-1">
                                    Experiences
                                </span>
                            </span>
                        </h1>

                        {/* SUBHEADLINE */}
                        <p className="text-lg sm:text-xl font-bold text-black max-w-lg mt-8 mb-10 leading-relaxed border-l-4 border-black pl-5">
                            Chasien is a full-service web agency crafting high-performance websites, brands, and digital products that refuse to be ignored.
                        </p>

                        {/* CTAS */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="#work"
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-neo-accent border-4 border-black shadow-neo-md font-black text-base uppercase tracking-wide hover:shadow-none hover:translate-x-2 hover:translate-y-2 active:translate-x-[8px] active:translate-y-[8px] active:shadow-none transition-all duration-100"
                            >
                                See Our Work
                                <ArrowRight strokeWidth={3} className="w-5 h-5" />
                            </a>
                            <a
                                href="#contact"
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-neo-bg border-4 border-black shadow-neo-md font-black text-base uppercase tracking-wide hover:bg-black hover:text-neo-secondary hover:shadow-none hover:translate-x-2 hover:translate-y-2 active:translate-x-[8px] active:translate-y-[8px] active:shadow-none transition-all duration-100"
                            >
                                Start a Project
                            </a>
                        </div>

                        {/* SOCIAL PROOF ROW */}
                        <div className="flex items-center gap-4 mt-10">
                            <div className="flex -space-x-2">
                                {['#FF6B6B', '#FFD93D', '#C4B5FD', '#000'].map((c, i) => (
                                    <div
                                        key={i}
                                        className="w-10 h-10 rounded-full border-4 border-black"
                                        style={{ backgroundColor: c }}
                                    />
                                ))}
                            </div>
                            <div>
                                <div className="flex gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4" strokeWidth={0} fill="#000" />
                                    ))}
                                </div>
                                <p className="text-sm font-bold">Trusted by 80+ happy clients</p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT — FLOATING VISUAL STACK */}
                    <div className="hidden lg:flex flex-col items-center relative h-[520px]">
                        {/* MAIN CARD */}
                        <div className="absolute top-0 right-0 w-72 bg-black border-4 border-black shadow-neo-xl p-8 animate-float">
                            <div className="flex items-center justify-between mb-6">
                                <span className="text-neo-secondary font-black text-xs uppercase tracking-widest border-2 border-neo-secondary px-2 py-1">Live</span>
                                <TrendingUp className="w-5 h-5 text-neo-secondary" strokeWidth={3} />
                            </div>
                            <p className="text-neo-secondary font-black text-4xl leading-none mb-2">+340%</p>
                            <p className="text-neo-secondary/60 font-bold text-sm">Avg. traffic growth</p>
                            <div className="mt-6 flex gap-1">
                                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                                    <div key={i} className="flex-1 bg-neo-secondary/20 rounded-none" style={{ height: `${h}px` }}>
                                        <div className="w-full bg-neo-secondary" style={{ height: `${h}px`, marginTop: `${90 - h}px` }} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* STAT STICKERS */}
                        {floatingStats.map(({ label, value, color, rotate }, i) => (
                            <div
                                key={i}
                                className={`absolute border-4 border-black ${color} shadow-neo-md ${rotate} px-5 py-4`}
                                style={{
                                    top: i === 0 ? '200px' : i === 1 ? '320px' : '100px',
                                    left: i === 0 ? '0px' : i === 1 ? '20px' : '40px',
                                }}
                            >
                                <p className="font-black text-3xl leading-none">{value}</p>
                                <p className="font-bold text-xs uppercase tracking-widest">{label}</p>
                            </div>
                        ))}

                        {/* AWARD BADGE */}
                        <div className="absolute bottom-0 right-4 w-24 h-24 rounded-full border-4 border-black bg-neo-accent shadow-neo-md flex flex-col items-center justify-center animate-spin-slow">
                            <Award className="w-6 h-6" strokeWidth={3} />
                            <span className="font-black text-xs uppercase text-center leading-tight mt-1">Top Agency</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* BOTTOM BORDER */}
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-black" />
        </section>
    )
}
