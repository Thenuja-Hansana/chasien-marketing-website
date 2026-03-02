import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
    {
        q: 'How long does a typical project take?',
        a: 'Most projects take 4–8 weeks from discovery to launch, depending on scope. We\'ll give you a precise timeline during our kickoff call. Rush timelines are possible for an additional fee.',
    },
    {
        q: 'What does a project with Chasien cost?',
        a: 'Our projects start at $5,000 for smaller websites and scale up based on complexity. We don\'t do cheap work — but every dollar delivers measurable returns. We\'ll scope your project and give you a transparent quote.',
    },
    {
        q: 'Do you work with startups and early-stage companies?',
        a: 'Absolutely. We love working with founders and helping them build from the ground up. We\'ve launched dozens of startups and know how to balance ambition with budget. Early-stage packages are available.',
    },
    {
        q: 'Can you redesign our existing website?',
        a: 'Yes — in fact, redesigns are a large part of what we do. We start by auditing your current site for UX gaps, conversion issues, and technical debt, then rebuild it right.',
    },
    {
        q: 'Do you offer ongoing support after launch?',
        a: 'Every project comes with a 30-day post-launch support window. After that, we offer monthly retainers for ongoing maintenance, content updates, SEO, and feature development.',
    },
    {
        q: 'What industries do you specialize in?',
        a: 'We\'ve worked across SaaS, e-commerce, healthcare, fintech, fashion, NGOs, and fitness. Our real specialty is figuring out what works for YOUR audience — not copy-pasting from another industry.',
    },
    {
        q: 'How do we start working together?',
        a: 'Hit the "Let\'s Talk" button, fill in a brief, and we\'ll schedule a 30-minute discovery call within 48 hours. No hard sell, no corporate fluff — just a real conversation about your project.',
    },
]

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    return (
        <section id="faq" className="py-24 sm:py-32 bg-neo-bg border-b-4 border-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-[35%_65%] gap-12 lg:gap-20">
                    {/* LEFT */}
                    <div className="lg:sticky lg:top-28 lg:self-start">
                        <div className="inline-block bg-neo-muted border-4 border-black px-4 py-2 shadow-neo-sm mb-4 -rotate-2">
                            <span className="font-black text-xs uppercase tracking-widest">FAQ</span>
                        </div>
                        <h2 className="font-black text-5xl sm:text-6xl uppercase tracking-tighter leading-[0.88] mb-8">
                            Got<br />Questions?
                        </h2>
                        <p className="font-bold text-base leading-relaxed text-black/70 border-l-4 border-black pl-5">
                            Can't find what you're looking for? Drop us a message — we usually reply within a few hours.
                        </p>
                        <a
                            href="#contact"
                            className="mt-8 inline-flex items-center gap-3 px-6 py-3 bg-black text-neo-secondary border-4 border-black shadow-neo-sm font-black text-sm uppercase tracking-wide hover:shadow-none hover:translate-x-1 hover:translate-y-1 active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-100"
                        >
                            Ask a Question →
                        </a>
                    </div>

                    {/* RIGHT — ACCORDION */}
                    <div className="border-t-4 border-black">
                        {faqs.map(({ q, a }, i) => (
                            <div key={i} className="border-b-4 border-black">
                                <button
                                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                    className={`w-full flex items-center justify-between gap-4 px-6 py-6 text-left transition-colors duration-100 ${openIndex === i ? 'bg-neo-secondary' : 'bg-neo-bg hover:bg-neo-bg/80'
                                        }`}
                                >
                                    <span className="font-black text-base sm:text-lg uppercase tracking-tight pr-4">{q}</span>
                                    <div
                                        className={`flex-shrink-0 w-10 h-10 border-4 border-black flex items-center justify-center shadow-neo-sm transition-all duration-100 ${openIndex === i ? 'bg-black shadow-none' : 'bg-neo-bg'
                                            }`}
                                    >
                                        {openIndex === i
                                            ? <Minus className="w-4 h-4 text-neo-secondary" strokeWidth={4} />
                                            : <Plus className="w-4 h-4" strokeWidth={4} />
                                        }
                                    </div>
                                </button>
                                {openIndex === i && (
                                    <div className="px-6 pb-6 bg-neo-secondary border-t-4 border-black">
                                        <p className="font-bold text-base leading-relaxed pt-4 text-black/80">{a}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
