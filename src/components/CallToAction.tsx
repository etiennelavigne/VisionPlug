'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Phone } from 'lucide-react';

export default function CallToAction() {
    return (
        <section className="py-20 md:py-28 px-4 md:px-8 bg-neutral-950 border-t border-neutral-900">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="relative overflow-hidden rounded-[2.5rem] bg-neutral-900/70 border border-white/10 px-6 py-14 md:px-16 md:py-20 text-center"
                >
                    {/* Subtle warm ambient glow */}
                    <div
                        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[36rem] h-[18rem] rounded-full bg-[#E3D5CA]/10 blur-3xl"
                        aria-hidden="true"
                    />

                    <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
                        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium uppercase tracking-widest text-[#E3D5CA] mb-6">
                            <span className="w-2 h-2 rounded-full bg-[#E3D5CA] animate-pulse" />
                            Disponible pour vos projets
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-5">
                            Un projet vidéo ou photo ?
                        </h2>

                        <p className="text-neutral-400 text-base md:text-lg max-w-xl leading-relaxed mb-10">
                            Besoin d&apos;images pour valoriser votre activité ou donner de l&apos;impact à vos projets ? Échangeons sur vos besoins pour créer des visuels qui vous ressemblent.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                            <Link
                                href="/contact"
                                className="group w-full sm:w-auto bg-[#E3D5CA] text-neutral-950 px-8 py-4 rounded-full font-semibold text-base hover:bg-white hover:scale-105 transition-all duration-300 inline-flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(227,213,202,0.25)]"
                            >
                                <span>Lancer un projet</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>

                            <a
                                href="mailto:vision.production34000@gmail.com"
                                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-white/15 text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300 inline-flex items-center justify-center gap-2.5 text-base font-medium"
                            >
                                <Mail className="w-4 h-4 text-[#E3D5CA]" />
                                <span>Envoyer un email</span>
                            </a>
                        </div>

                        <a
                            href="tel:+33638183727"
                            className="mt-6 inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-[#E3D5CA] transition-colors"
                        >
                            <Phone className="w-4 h-4 text-[#E3D5CA]" />
                            <span>+33 6 38 18 37 27</span>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
