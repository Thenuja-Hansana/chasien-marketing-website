import { ExternalLink, Star } from 'lucide-react'

const projects = [
    {
        title: 'NovaTech SaaS',
        category: 'Web App & Branding',
        desc: 'Built a complete SaaS dashboard and marketing site for a B2B analytics startup — went from 0 to 12k users in 4 months.',
        color: 'bg-neo-accent',
        year: '2024',
        big: true,
    },
    {
        title: 'Lumière Fashion',
        category: 'E-Commerce',
        desc: 'High-end Shopify store with custom liquid templates. 220% increase in conversion rate.',
        color: 'bg-neo-secondary',
        year: '2024',
        big: false,
    },
    {
        title: 'Roam Travel App',
        category: 'Mobile & Web',
        desc: 'React Native travel app with AI-powered itinerary planning. 50k downloads in launch month.',
        color: 'bg-neo-muted',
        year: '2023',
        big: false,
    },
    {
        title: 'Apex Fitness',
        category: 'Brand Identity',
        desc: 'Full rebrand including logo, design system, and website for a national fitness chain.',
        color: 'bg-black',
        year: '2023',
        big: false,
    },
    {
        title: 'GreenRoot NGO',
        category: 'Strategy & Web',
        desc: 'Rebuilt their digital presence, raising 3x more donations through improved UX and SEO.',
        color: 'bg-neo-bg',
        year: '2023',
        big: false,
    },
]

export default function Work() {
    const featured = projects[0]
    const rest = projects.slice(1)

    return (
        <section id="work" className="py-24 sm:py-32 bg-neo-secondary border-b-4 border-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
                    <div>
                        <div className="inline-block bg-black border-4 border-black px-4 py-2 shadow-neo-sm mb-4 -rotate-1">
                            <span className="font-black text-xs uppercase tracking-widest text-neo-secondary">Our Work</span>
                        </div>
                        <h2 className="font-black text-5xl sm:text-7xl uppercase tracking-tighter leading-[0.88]">
                            Featured<br />Projects
                        </h2>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5" strokeWidth={0} fill="#000" />)}
                        </div>
                        <span className="font-black text-sm uppercase tracking-wide">5.0 Average Rating</span>
                    </div>
                </div>

                {/* FEATURED + GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-0 border-4 border-black shadow-neo-xl">
                    {/* BIG FEATURED */}
                    <div className={`${featured.color} border-r-0 lg:border-r-4 border-b-4 lg:border-b-0 border-black p-8 sm:p-12 flex flex-col justify-between min-h-[400px] group hover:-translate-y-1 transition-all duration-200`}>
                        <div>
                            <div className="flex items-start justify-between mb-8">
                                <div className="inline-block bg-black px-3 py-1.5 border-2 border-black">
                                    <span className="font-black text-xs uppercase tracking-widest text-neo-secondary">{featured.category}</span>
                                </div>
                                <span className="font-black text-sm text-white/50">{featured.year}</span>
                            </div>
                            <h3 className="font-black text-4xl sm:text-5xl uppercase tracking-tighter leading-none text-white mb-6">
                                {featured.title}
                            </h3>
                            <p className="font-bold text-base text-white/80 max-w-sm leading-relaxed">
                                {featured.desc}
                            </p>
                        </div>
                        <a
                            href="#"
                            className="mt-8 inline-flex items-center gap-3 self-start bg-neo-secondary border-4 border-black px-6 py-3 font-black text-sm uppercase tracking-wide shadow-neo-sm hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all duration-100"
                        >
                            View Case Study <ExternalLink className="w-4 h-4" strokeWidth={3} />
                        </a>
                    </div>

                    {/* SMALLER CARDS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1">
                        {rest.map(({ title, category, desc, color, year }, i) => (
                            <div
                                key={i}
                                className={`${color} border-b-4 border-black sm:border-r-4 lg:border-r-0 p-6 flex flex-col justify-between group hover:shadow-inner transition-all duration-200 cursor-pointer last:border-b-0`}
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className={`font-black text-xs uppercase tracking-widest ${color === 'bg-black' ? 'text-neo-secondary' : 'text-black'}`}>
                                            {category}
                                        </span>
                                        <span className={`font-bold text-xs ${color === 'bg-black' ? 'text-neo-secondary/50' : 'text-black/40'}`}>{year}</span>
                                    </div>
                                    <h3 className={`font-black text-xl uppercase tracking-tighter mb-2 ${color === 'bg-black' ? 'text-neo-secondary' : 'text-black'}`}>
                                        {title}
                                    </h3>
                                    <p className={`font-bold text-xs leading-relaxed ${color === 'bg-black' ? 'text-neo-secondary/60' : 'text-black/60'}`}>
                                        {desc}
                                    </p>
                                </div>
                                <div className={`mt-4 text-xs font-black uppercase tracking-widest ${color === 'bg-black' ? 'text-neo-secondary' : 'text-black'} flex items-center gap-1 group-hover:gap-3 transition-all duration-200`}>
                                    View →
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* VIEW ALL */}
                <div className="mt-10 flex justify-center">
                    <a
                        href="#"
                        className="inline-flex items-center gap-3 px-10 py-4 bg-black text-neo-secondary border-4 border-black shadow-neo-md font-black text-base uppercase tracking-wide hover:shadow-none hover:translate-x-2 hover:translate-y-2 active:translate-x-[8px] active:translate-y-[8px] transition-all duration-100"
                    >
                        View All Projects →
                    </a>
                </div>
            </div>
        </section>
    )
}
