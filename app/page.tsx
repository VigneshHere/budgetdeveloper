"use client";
import React from 'react';
import { useState } from 'react';
import {
    Code2,
    Layers,
    Cpu,
    Globe,
    Mail,
    Instagram,
    Facebook,
    Phone
} from 'lucide-react';

export default function BudgetDeveloperLanding() {
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [loading, setLoading] = useState(false);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const [showCapabilities, setShowCapabilities] = useState(false);

    const [menuOpen, setMenuOpen] = useState(false);




    return (
        <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans">

            {/* NAV */}
            <nav className="fixed top-0 w-full z-50 border-b border-zinc-800/50 bg-[#0a0a0a]/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

                    {/* Logo */}
                    <div className="font-mono text-sm tracking-tighter">
                        <span className="text-blue-500">budget</span>developer
                        <span className="text-zinc-500">.in</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex gap-8 text-xs font-mono uppercase tracking-widest text-zinc-400">
                        <a href="#expertise" className="hover:text-white">Expertise</a>
                        <a href="#stack" className="hover:text-white">Stack</a>
                        <a href="#contact" className="hover:text-white">Contact</a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-zinc-400 text-sm font-mono"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        MENU
                    </button>
                </div>

                {/* Mobile Menu Panel */}
                {menuOpen && (
                    <div className="md:hidden border-t border-zinc-800 bg-[#0a0a0a]">
                        <div className="flex flex-col px-4 py-4 gap-4 text-sm font-mono uppercase tracking-widest text-zinc-400">
                            <a href="#expertise" onClick={() => setMenuOpen(false)}>Expertise</a>
                            <a href="#stack" onClick={() => setMenuOpen(false)}>Stack</a>
                            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
                        </div>
                    </div>
                )}
            </nav>


            {/* HERO */}
            <section className="pt-32 pb-20 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-[10px] font-mono text-blue-400 mb-6 uppercase tracking-wider">
                        Available for Architecture & Development
                    </div>

                    <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.1] mb-8">
                        Engineering interfaces <br />
                        <span className="text-zinc-500">that perform at scale.</span>
                    </h1>

                    <p className="max-w-2xl text-lg md:text-xl text-zinc-400 leading-relaxed mb-10">
                        15+ years of designing, planning, and engineering frontend systems for complex products.
                        I work across UI/UX design, project planning, and high-performance implementation using React and Angular.

                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full">
                        <a
                            href="#contact"
                            className="w-full sm:w-auto text-center px-8 py-4 bg-white text-black font-medium rounded-sm"
                        >
                            Consult with an Expert
                        </a>

                        <button
                            onClick={() => setShowCapabilities(true)}
                            className="w-full sm:w-auto px-8 py-4 border border-zinc-800 font-mono text-sm rounded-sm hover:border-blue-500 transition-colors"
                        >
                            cat capability.txt
                        </button>

                    </div>
                </div>
            </section>
            {showCapabilities && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur z-50 flex items-center justify-center">
                    <div className="max-w-3xl w-[92%] max-h-[80vh] overflow-y-auto bg-[#0d0d0d] border border-zinc-800 rounded-lg font-mono text-xs sm:text-sm">
                        <div className="flex justify-between items-center px-4 py-2 border-b border-zinc-800">
                            <span className="text-zinc-500">~/capability.txt</span>
                            <button
                                onClick={() => setShowCapabilities(false)}
                                className="text-zinc-500 hover:text-white"
                            >
                                ✕
                            </button>
                        </div>

                        <pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words leading-relaxed">
                            {`Frontend Architecture
- React (Next.js), Angular (Universal)
- Scalable component systems
- Design system ownership

UI / UX Design
- Interface design (Figma)
- Accessibility-first decisions
- Performance-driven layouts

Project Planning
- Requirement breakdown
- Technical decision-making
- Long-term maintainability planning

Engineering
- TypeScript, modern JS
- State management (Redux, RxJS)
- Core Web Vitals optimization`}
                        </pre>
                    </div>
                </div>
            )}

            {/* TERMINAL */}
            <section id="expertise" className="py-16 px-4 sm:px-6 bg-zinc-950/50">
                <div className="max-w-5xl mx-auto border border-zinc-800 rounded-lg bg-[#0d0d0d] p-4 sm:p-6 font-mono text-xs sm:text-sm">
                    <pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words leading-relaxed">{`const SeniorExpertise = {
  experience: '15+ Years',
  design: 'UI/UX design with strong usability and accessibility focus',
  planning: 'Requirement analysis, project planning, and technical roadmaps',
  frontend: ['React', 'Angular', 'TypeScript'],
  architecture: 'Design systems & scalable frontend architecture',
  delivery: 'On-budget delivery with long-term maintainability'
};`}</pre>
                </div>
            </section>

            {/* STACK */}
            <section id="stack" className="py-24 px-6">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 gap-10 md:grid-cols-3">
                    <div>
                        <Code2 className="text-blue-500 mb-4" size={32} />
                        <h3 className="text-lg font-medium mb-2">Frontend Engineering</h3>
                        <p className="text-sm text-zinc-500">
                            React (Next.js) and Angular used where they make sense — balancing performance, maintainability, and long-term product needs.
                        </p>
                    </div>

                    <div>
                        <Layers className="text-blue-500 mb-4" size={32} />
                        <h3 className="text-lg font-medium mb-2">Design & UX Ownership</h3>
                        <p className="text-sm text-zinc-500">
                            Interface design, usability decisions, and scalable design systems built for real teams, not just demos.
                        </p>
                    </div>

                    <div>
                        <Cpu className="text-blue-500 mb-4" size={32} />
                        <h3 className="text-lg font-medium mb-2">Planning & Delivery</h3>
                        <p className="text-sm text-zinc-500">
                            Project planning, technical decision-making, performance optimization, and clean delivery without legacy debt.
                        </p>
                    </div>
                </div>
            </section>

            {/* CONTACT */}
            <footer id="contact" className="py-24 px-6 border-t border-zinc-900 bg-zinc-950">


                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16">
                    <form
                        onSubmit={async (e) => {
                            e.preventDefault();
                            setLoading(true);
                            setStatus('idle');

                            try {
                                setStatus('success'); // optimistic UI (instant)

                                const res = await fetch('/api/contact', {
                                    method: 'POST',
                                    body: new URLSearchParams({
                                        name,
                                        email,
                                        message,
                                    }),
                                });

                                if (!res.ok) throw new Error('Failed');

                                setName('');
                                setEmail('');
                                setMessage('');
                            } catch (err) {
                                setStatus('error');
                            }
                            finally {
                                setLoading(false);
                            }
                        }}
                        className="space-y-4 max-w-md"
                    >
                        <input
                            type="text"
                            placeholder="Your name"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-black border border-zinc-800 px-4 py-3 text-sm outline-none focus:border-blue-500"
                        />

                        <input
                            type="email"
                            placeholder="Your email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-black border border-zinc-800 px-4 py-3 text-sm outline-none focus:border-blue-500"
                        />

                        <textarea
                            placeholder="Tell me about your project"
                            rows={4}
                            required
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="w-full bg-black border border-zinc-800 px-4 py-3 text-sm outline-none focus:border-blue-500"
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-3 bg-white text-black text-sm font-medium disabled:opacity-50"
                        >
                            {loading ? 'Sending securely…' : 'Send message'}
                        </button>


                        {/* STATUS MESSAGE */}
                        {status === 'success' && (
                            <p className="text-green-400 text-sm font-mono">
                                ✔ Message sent successfully. I’ll get back to you shortly.
                            </p>
                        )}

                        {status === 'error' && (
                            <p className="text-red-400 text-sm font-mono">
                                ✖ Something went wrong. Please try again or email me directly.
                            </p>
                        )}
                    </form>

                    <div>
                        <h2 className="text-3xl font-semibold mb-6 italic underline decoration-blue-500">
                            Let’s talk architecture.
                        </h2>

                        <p className="text-zinc-400 mb-8">
                            Independent frontend architect working with distributed teams and global clients.
                        </p>

                        <div className="space-y-4">
                            <div className="space-y-4">
                                <a
                                    href="mailto:restartcreatively@gmail.com"
                                    className="flex items-center gap-4 text-zinc-300 hover:text-blue-400 transition-colors"
                                >
                                    <Mail size={18} />
                                    restartcreatively@gmail.com
                                </a>

                                <a
                                    href="tel:+919886324034"
                                    className="flex items-center gap-4 text-zinc-300 hover:text-blue-400 transition-colors"
                                >
                                    <Phone size={18} />
                                    +91 98863 24034
                                </a>
                            </div>

                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-4">
                            <a
                                href="https://www.instagram.com/restart_creatively"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-zinc-300 hover:text-blue-400 transition-colors"
                            >
                                <Instagram size={18} />
                                Restart Creatively
                            </a>

                            <a
                                href="https://www.facebook.com/profile.php?id=61578688021810"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-zinc-300 hover:text-blue-400 transition-colors"
                            >
                                <Facebook size={18} />
                                Restart Creatively
                            </a>
                        </div>

                    </div>
                </div>

                <div className="mt-20 text-center text-[10px] font-mono text-zinc-600 uppercase">
                    © 2026 budgetdeveloper.in
                </div>
            </footer>
        </div>
    );
}
