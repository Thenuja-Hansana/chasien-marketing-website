import { useState, useEffect } from 'react'
import { Menu, X, Zap } from 'lucide-react'

const navLinks = ['Services', 'Work', 'Process', 'Testimonials', 'FAQ']

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 bg-neo-bg border-b-4 border-black transition-all duration-200 ${scrolled ? 'shadow-neo-md' : ''
                }`}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
                {/* LOGO */}
                <a href="#" className="flex items-center gap-3 group">
                    <div className="border-4 border-black bg-neo-secondary px-3 py-1.5 shadow-neo-sm group-hover:shadow-none group-hover:translate-x-1 group-hover:translate-y-1 transition-all duration-150">
                        <div className="flex items-center gap-1.5">
                            <Zap className="w-4 h-4" strokeWidth={4} fill="black" />
                            <span className="font-black text-base uppercase tracking-tighter text-black">Chasien</span>
                        </div>
                    </div>
                </a>

                {/* DESKTOP LINKS */}
                <ul className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <li key={link}>
                            <a
                                href={`#${link.toLowerCase()}`}
                                className="px-4 py-2 font-bold text-sm uppercase tracking-wide text-black border-4 border-transparent hover:border-black hover:bg-neo-accent hover:shadow-neo-sm transition-all duration-100"
                            >
                                {link}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* CTA + HAMBURGER */}
                <div className="flex items-center gap-3">
                    <a
                        href="#contact"
                        className="hidden sm:inline-flex items-center px-5 py-2.5 bg-black text-neo-secondary font-black text-sm uppercase tracking-wide border-4 border-black shadow-neo-sm hover:shadow-none hover:translate-x-1 hover:translate-y-1 active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-100"
                    >
                        Let's Talk
                    </a>
                    <button
                        onClick={() => setOpen(!open)}
                        className="md:hidden w-11 h-11 border-4 border-black flex items-center justify-center bg-neo-bg shadow-neo-sm hover:bg-neo-accent hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-100"
                        aria-label="Toggle menu"
                    >
                        {open ? <X strokeWidth={3} className="w-5 h-5" /> : <Menu strokeWidth={3} className="w-5 h-5" />}
                    </button>
                </div>
            </nav>

            {/* MOBILE MENU */}
            {open && (
                <div className="md:hidden border-t-4 border-black bg-neo-bg">
                    {navLinks.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            onClick={() => setOpen(false)}
                            className="block px-6 py-4 font-black text-lg uppercase tracking-wide border-b-4 border-black hover:bg-neo-accent transition-colors duration-100"
                        >
                            {link}
                        </a>
                    ))}
                    <div className="p-4">
                        <a
                            href="#contact"
                            onClick={() => setOpen(false)}
                            className="block text-center px-6 py-4 bg-black text-neo-secondary font-black text-base uppercase tracking-wide border-4 border-black hover:bg-neo-accent hover:text-black transition-colors duration-100"
                        >
                            Let's Talk
                        </a>
                    </div>
                </div>
            )}
        </header>
    )
}
