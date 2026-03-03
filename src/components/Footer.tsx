import { Star, Zap, ArrowUpRight } from 'lucide-react'

const footerLinks = {
    Services: ['Web Development', 'Brand & Design', 'SEO & Growth', 'E-Commerce', 'Mobile Apps'],
    Company: ['About Us', 'Our Work', 'Process', 'Careers', 'Blog'],
    Connect: ['Twitter / X', 'LinkedIn', 'Instagram', 'Dribbble', 'GitHub'],
}

export default function Footer() {
    return (
        <footer className="bg-neo-secondary border-t-4 border-black">
            {/* TOP MARQUEE DIVIDER */}
            <div className="border-b-4 border-black bg-black py-3 overflow-hidden">
                <div className="flex gap-16 animate-[marquee_20s_linear_infinite] whitespace-nowrap w-max">
                    {[...Array(12)].map((_, i) => (
                        <span key={i} className="flex items-center gap-4">
                            <Star className="w-3 h-3 text-neo-secondary" strokeWidth={0} fill="#FFD93D" />
                            <span className="font-black text-xs uppercase tracking-[0.3em] text-neo-secondary">Chasien</span>
                        </span>
                    ))}
                </div>
            </div>

            {/* MAIN FOOTER BODY */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-12 mb-16">
                    {/* LEFT — BRAND */}
                    <div>
                        <a href="#" className="inline-flex items-center gap-2 border-4 border-black bg-neo-bg px-5 py-3 shadow-neo-md mb-8 hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-150 group">
                            <Zap className="w-5 h-5" strokeWidth={4} fill="black" />
                            <span className="font-black text-xl uppercase tracking-tighter">Chasien</span>
                        </a>
                        <p className="font-bold text-base leading-relaxed max-w-xs border-l-4 border-black pl-5 mb-8">
                            A full-service web agency building bold, high-performance digital experiences for brands that refuse to be boring.
                        </p>
                        {/* SPINNING STAR BADGE */}
                        <div className="relative inline-block w-24 h-24">
                            <div className="absolute inset-0 rounded-full border-4 border-black bg-black flex items-center justify-center animate-spin-slow shadow-neo-sm">
                                <Star className="w-8 h-8 text-neo-secondary" strokeWidth={0} fill="#FFD93D" />
                            </div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="font-black text-xs text-neo-secondary text-center leading-tight uppercase" style={{ textShadow: 'none' }}>
                                    ★★★★★
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT — LINKS */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
                        {Object.entries(footerLinks).map(([category, links]) => (
                            <div key={category}>
                                <div className="border-b-4 border-black pb-3 mb-5">
                                    <h4 className="font-black text-xs uppercase tracking-widest">{category}</h4>
                                </div>
                                <ul className="space-y-3">
                                    {links.map((link) => (
                                        <li key={link}>
                                            <a
                                                href="#"
                                                className="font-bold text-sm text-black/70 hover:text-black hover:bg-black hover:text-neo-secondary px-2 py-1 -ml-2 inline-flex items-center gap-1 transition-all duration-100 group"
                                            >
                                                {link}
                                                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-100" strokeWidth={3} />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* BOTTOM ROW */}
                <div className="border-t-4 border-black pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="font-bold text-sm uppercase tracking-widest text-black/60">
                        © 2025 Chasien. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        {['Privacy', 'Terms', 'Cookies'].map((item) => (
                            <a
                                key={item}
                                href="#"
                                className="font-bold text-xs uppercase tracking-widest text-black/60 hover:text-black hover:border-b-2 hover:border-black transition-all duration-100 pb-0.5"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 border-2 border-black animate-pulse" />
                        <span className="font-black text-xs uppercase tracking-widest">Taking New Projects</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
