import { Code2, Palette, BarChart3, ShoppingCart, Smartphone, Globe } from 'lucide-react'

const services = [
    {
        icon: Code2,
        title: 'Web Development',
        desc: 'Lightning-fast, pixel-perfect websites built with modern tech stacks. We don\'t template — we architect.',
        color: 'bg-neo-accent',
        textColor: 'text-white',
    },
    {
        icon: Palette,
        title: 'Brand & Design',
        desc: 'Bold visual identities that stand out in a sea of corporate beige. Logos, systems, and everything in between.',
        color: 'bg-neo-secondary',
        textColor: 'text-black',
    },
    {
        icon: BarChart3,
        title: 'SEO & Growth',
        desc: 'Data-driven strategies that put your brand in front of the right audience at the right moment.',
        color: 'bg-neo-muted',
        textColor: 'text-black',
    },
    {
        icon: ShoppingCart,
        title: 'E-Commerce',
        desc: 'High-converting online stores built to sell. Shopify, custom carts, payment flows — we handle it all.',
        color: 'bg-neo-bg',
        textColor: 'text-black',
    },
    {
        icon: Smartphone,
        title: 'Mobile Apps',
        desc: 'React Native and PWA solutions that feel native, load fast, and keep users coming back.',
        color: 'bg-black',
        textColor: 'text-neo-secondary',
    },
    {
        icon: Globe,
        title: 'Digital Strategy',
        desc: 'End-to-end digital roadmaps. From MVP to market domination — we map the path and walk it with you.',
        color: 'bg-neo-accent',
        textColor: 'text-white',
    },
]

export default function Services() {
    return (
        <section id="services" className="py-24 sm:py-32 bg-neo-bg border-b-4 border-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* HEADER */}
                <div className="mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div>
                        <div className="inline-block bg-neo-muted border-4 border-black px-4 py-2 shadow-neo-sm mb-4 rotate-1">
                            <span className="font-black text-xs uppercase tracking-widest">What We Do</span>
                        </div>
                        <h2 className="font-black text-5xl sm:text-7xl uppercase tracking-tighter leading-[0.88]">
                            Our<br />
                            <span className="text-stroke">Services</span>
                        </h2>
                    </div>
                    <p className="text-lg font-bold max-w-sm border-l-4 border-black pl-5 leading-relaxed">
                        Everything your business needs to grow online — under one roof, no compromises.
                    </p>
                </div>

                {/* GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t-4 border-l-4 border-black">
                    {services.map(({ icon: Icon, title, desc, color, textColor }, i) => (
                        <div
                            key={i}
                            className={`${color} border-r-4 border-b-4 border-black p-8 group hover:-translate-y-1 hover:shadow-neo-md transition-all duration-200 cursor-pointer`}
                        >
                            <div className={`inline-flex p-3 border-4 border-black ${textColor === 'text-white' ? 'bg-black' : 'bg-black'} shadow-neo-sm mb-6 group-hover:rotate-6 transition-transform duration-200`}>
                                <Icon className="w-6 h-6 text-neo-secondary" strokeWidth={3} />
                            </div>
                            <h3 className={`font-black text-xl uppercase tracking-tight ${textColor} mb-3`}>{title}</h3>
                            <p className={`font-bold text-sm leading-relaxed ${textColor === 'text-white' ? 'text-white/80' : 'text-black/70'}`}>{desc}</p>
                            <div className={`mt-6 inline-flex items-center gap-2 font-black text-xs uppercase tracking-widest ${textColor} border-b-2 ${textColor === 'text-white' ? 'border-white' : 'border-black'} pb-0.5`}>
                                Learn more →
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
