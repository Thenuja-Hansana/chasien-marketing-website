import Marquee from 'react-fast-marquee'
import { Star } from 'lucide-react'

const items = [
    'Web Design',
    'Brand Identity',
    'Development',
    'SEO & Growth',
    'UX Strategy',
    'E-Commerce',
    'Mobile Apps',
    'Digital Marketing',
]

export default function MarqueeTicker() {
    return (
        <section className="border-y-4 border-black bg-black overflow-hidden py-4">
            <Marquee speed={60} gradient={false} autoFill>
                {items.map((item, i) => (
                    <span key={i} className="flex items-center gap-4 mx-8">
                        <Star className="w-4 h-4 text-neo-secondary animate-spin-slow" strokeWidth={0} fill="#FFD93D" />
                        <span className="font-black text-lg uppercase tracking-widest text-neo-secondary whitespace-nowrap">
                            {item}
                        </span>
                    </span>
                ))}
            </Marquee>
        </section>
    )
}
