import Marquee from 'react-fast-marquee'
import { Quote, Star } from 'lucide-react'

const testimonials = [
    {
        name: 'Sarah Chen',
        role: 'CEO, NovaTech',
        quote: 'Chasien didn\'t just build us a website — they built us a growth engine. In 4 months we went from invisible to industry-known.',
        color: 'bg-neo-accent',
        textColor: 'text-white',
        rotate: '-rotate-2',
    },
    {
        name: 'Marco Bianchi',
        role: 'Founder, Lumière',
        quote: 'The most professional team I\'ve worked with. They challenged our thinking, pushed back on bad ideas, and delivered something extraordinary.',
        color: 'bg-neo-secondary',
        textColor: 'text-black',
        rotate: 'rotate-1',
    },
    {
        name: 'Priya Nair',
        role: 'Product Lead, Roam',
        quote: 'Our app launch hit 50k downloads in the first month. Chasien\'s UX thinking is genuinely world-class.',
        color: 'bg-neo-muted',
        textColor: 'text-black',
        rotate: '-rotate-1',
    },
    {
        name: 'James O\'Brien',
        role: 'CMO, Apex Fitness',
        quote: 'The rebrand completely transformed how people perceive us. Membership sign-ups jumped 80% after launch.',
        color: 'bg-black',
        textColor: 'text-neo-secondary',
        rotate: 'rotate-2',
    },
    {
        name: 'Anika Müller',
        role: 'Director, GreenRoot',
        quote: 'They understood our mission immediately. The new site tripled our donation rates and brought in major partnerships.',
        color: 'bg-neo-accent',
        textColor: 'text-white',
        rotate: '-rotate-1',
    },
    {
        name: 'Tom Rashid',
        role: 'CTO, BlockFlow',
        quote: 'Technical excellence, creative bravery, and zero corporate mediocrity. That\'s Chasien in three phrases.',
        color: 'bg-neo-bg',
        textColor: 'text-black',
        rotate: 'rotate-1',
    },
]

function TestimonialCard({ name, role, quote, color, textColor, rotate }: typeof testimonials[0]) {
    return (
        <div
            className={`${color} border-4 border-black shadow-neo-md ${rotate} mx-4 w-80 flex-shrink-0 p-8 flex flex-col justify-between hover:-translate-y-2 hover:shadow-neo-xl transition-all duration-200 cursor-default`}
        >
            <div>
                <Quote
                    className={`w-8 h-8 mb-4 ${textColor === 'text-white' ? 'text-white/40' : textColor === 'text-neo-secondary' ? 'text-neo-secondary/40' : 'text-black/30'}`}
                    strokeWidth={3}
                    fill="currentColor"
                />
                <p className={`font-bold text-base leading-relaxed ${textColor}`}>"{quote}"</p>
            </div>
            <div className="mt-8">
                <div className="flex gap-0.5 mb-3">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            className={`w-3 h-3 ${textColor === 'text-white' ? 'text-white' : textColor === 'text-neo-secondary' ? 'text-neo-secondary' : 'text-black'}`}
                            strokeWidth={0}
                            fill="currentColor"
                        />
                    ))}
                </div>
                <p className={`font-black text-sm uppercase tracking-tight ${textColor}`}>{name}</p>
                <p className={`font-bold text-xs uppercase tracking-widest ${textColor === 'text-white' ? 'text-white/50' : textColor === 'text-neo-secondary' ? 'text-neo-secondary/50' : 'text-black/50'}`}>
                    {role}
                </p>
            </div>
        </div>
    )
}

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 sm:py-32 bg-neo-bg border-b-4 border-black overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-16">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div>
                        <div className="inline-block bg-neo-accent border-4 border-black px-4 py-2 shadow-neo-sm mb-4 rotate-1">
                            <span className="font-black text-xs uppercase tracking-widest text-white">Client Love</span>
                        </div>
                        <h2 className="font-black text-5xl sm:text-7xl uppercase tracking-tighter leading-[0.88]">
                            What They<br />
                            <span className="text-stroke">Say</span>
                        </h2>
                    </div>
                    <div className="border-4 border-black bg-neo-secondary p-6 shadow-neo-md -rotate-1">
                        <p className="font-black text-4xl leading-none">4.9<span className="text-xl">/5</span></p>
                        <p className="font-bold text-xs uppercase tracking-widest mt-1">Average Rating</p>
                        <div className="flex gap-0.5 mt-2">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-4 h-4" strokeWidth={0} fill="black" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* MARQUEE ROW 1 */}
            <Marquee speed={40} gradient={false}>
                {testimonials.map((t, i) => (
                    <TestimonialCard key={i} {...t} />
                ))}
            </Marquee>

            {/* MARQUEE ROW 2 — reversed */}
            <div className="mt-6">
                <Marquee speed={35} gradient={false} direction="right">
                    {[...testimonials].reverse().map((t, i) => (
                        <TestimonialCard key={i} {...t} />
                    ))}
                </Marquee>
            </div>
        </section>
    )
}
