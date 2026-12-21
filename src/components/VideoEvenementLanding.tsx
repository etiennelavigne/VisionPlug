'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Plus, X, ChevronDown, CheckCircle2 } from 'lucide-react';
import { projects } from '@/data/projects';
import ProjectThumbnail from '@/components/ProjectThumbnail';

const HERO_VIDEO_ID = 'UztIBA57glQ'; // Aftermovie (correspond à /vignette-aftermovie.jpg)
const FEATURED_PROJECT_IDS = [26, 12]; // Aftermovie d'évènement, Aftermovie

const BENEFITS = [
    {
        num: '01',
        title: 'Remercier',
        description: "Vos participants revivent l'événement et le partagent.",
    },
    {
        num: '02',
        title: "Vendre l'édition suivante",
        description: "Rien ne remplit mieux une inscription qu'un film de l'année d'avant.",
    },
    {
        num: '03',
        title: 'Convaincre vos sponsors',
        description: 'Leur visibilité, en images, pour renouveler les partenariats.',
    },
    {
        num: '04',
        title: 'Nourrir vos réseaux',
        description: 'Des images dynamiques à partager sur vos réseaux pendant des mois.',
    },
];

const PROCESS_STEPS = [
    {
        num: '01',
        title: 'Brief',
        description:
            "Programme, moments clés, ambiance voulue. On cale ensemble ce qu'il ne faut pas rater.",
    },
    {
        num: '02',
        title: 'Le jour J',
        description:
            'Je filme discrètement, en mouvement, avec drone si le lieu le permet.',
    },
    {
        num: '03',
        title: 'Livraison',
        description:
            "L'aftermovie complet, monté, étalonné et livré rapidement, prêt à être diffusé sur tous vos canaux.",
    },
];

const DELIVERABLE_TAGS = [
    'Tournage sur toute la durée',
    'Drone (selon autorisation)',
    'Montage rythmé',
    'Musique',
    'Film complet 16:9',
    'Déplacement en France',
];

const FAQ_ITEMS = [
    {
        question: "Combien de temps à l'avance réserver ?",
        answer: 'Idéalement 1 à 2 mois avant, surtout de mai à septembre.',
    },
    {
        question: 'Quel tarif ?',
        answer:
            "Sur devis, selon la durée de l'événement et les livrables. Décrivez votre événement pour recevoir votre proposition sur mesure.",
    },
    {
        question: "Et les droits d'utilisation ?",
        answer:
            "Vous diffusez l'aftermovie librement sur tous vos canaux (site, réseaux sociaux, présentations), sans limite de durée.",
    },
    {
        question: "Le drone, c'est possible partout ?",
        answer: "Selon le lieu et la réglementation. Je m'occupe des démarches.",
    },
];

const EVENT_TYPES = [
    'Séminaire / Conférence',
    "Soirée d'entreprise",
    'Lancement produit / Inauguration',
    'Événement sportif',
    'Salon / Congrès',
    'Festival / Concert',
    'Autre',
];

const ATTENDEE_RANGES = [
    'Moins de 50 participants',
    '50 – 150 participants',
    '150 – 500 participants',
    'Plus de 500 participants',
    'À définir',
];

const BUDGET_RANGES = [
    'Moins de 1 500 €',
    '1 500 € – 3 000 €',
    '3 000 € – 5 000 €',
    'Plus de 5 000 €',
    'À définir ensemble',
];

export default function VideoEvenementLanding() {
    const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
    const [openFaqIndices, setOpenFaqIndices] = useState<number[]>([0, 1, 2, 3]);

    const [formState, setFormState] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        videoType: '',
        desiredDate: '',
        location: '',
        attendees: '',
        budget: '',
        message: '',
        website: '', // Honeypot anti-spam
    });
    const [status, setStatus] = useState<{
        loading: boolean;
        success: boolean;
        error: string | null;
    }>({
        loading: false,
        success: false,
        error: null,
    });

    const featuredProjects = FEATURED_PROJECT_IDS.map((id) =>
        projects.find((p) => p.id === id)
    ).filter((p): p is (typeof projects)[number] => Boolean(p));

    // Close modal on Escape & lock scroll while open
    useEffect(() => {
        if (!activeVideoId) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setActiveVideoId(null);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [activeVideoId]);

    const toggleFaq = (index: number) => {
        setOpenFaqIndices((prev) =>
            prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus({ loading: true, success: false, error: null });

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formState,
                    source: 'Landing Vidéo Événement / Aftermovie',
                }),
            });

            const data = await response.json().catch(() => null);

            if (response.ok) {
                setStatus({ loading: false, success: true, error: null });
                setFormState({
                    name: '',
                    company: '',
                    email: '',
                    phone: '',
                    videoType: '',
                    desiredDate: '',
                    location: '',
                    attendees: '',
                    budget: '',
                    message: '',
                    website: '',
                });
            } else {
                setStatus({
                    loading: false,
                    success: false,
                    error:
                        data?.error ||
                        "Une erreur est survenue lors de l'envoi. Vous pouvez aussi me contacter au +33 6 38 18 37 27.",
                });
            }
        } catch {
            setStatus({
                loading: false,
                success: false,
                error:
                    "Une erreur est survenue lors de l'envoi. Vous pouvez aussi me contacter au +33 6 38 18 37 27.",
            });
        }
    };

    return (
        <div
            id="top"
            className="min-h-screen bg-[#080808] text-white font-[family-name:var(--font-geist-sans)] selection:bg-[#E3D5CA] selection:text-neutral-950"
        >
            {/* Minimal Landing Header */}
            <header className="absolute top-0 inset-x-0 z-40">
                <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
                    <a href="#top" className="relative block w-16 h-16 md:w-20 md:h-20 shrink-0">
                        <Image
                            src="/logo-white.png"
                            alt="Vision Plug"
                            fill
                            sizes="80px"
                            className="object-contain object-left"
                            priority
                        />
                    </a>

                    <nav className="flex items-center gap-5 md:gap-7 text-xs md:text-sm">
                        <a
                            href="#realisations"
                            className="hidden sm:inline-block text-neutral-300 hover:text-white transition-colors"
                        >
                            Réalisations
                        </a>
                        <a
                            href="#faq"
                            className="hidden sm:inline-block text-neutral-300 hover:text-white transition-colors"
                        >
                            FAQ
                        </a>
                        <a
                            href="#devis"
                            className="bg-[#E3D5CA] text-neutral-950 px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-white transition-all duration-300 inline-flex items-center gap-1.5 shadow-[0_0_20px_rgba(227,213,202,0.2)]"
                        >
                            <span>Demander un devis</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative min-h-[82vh] md:min-h-[90vh] flex items-center overflow-hidden">
                {/* Background photo */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/vignette-aftermovie.jpg"
                        alt="Tournage aftermovie événementiel"
                        fill
                        priority
                        quality={85}
                        sizes="100vw"
                        className="object-cover object-center"
                    />
                    {/* Directional dark scrims */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/75 to-[#080808]/40" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/60" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 pt-32 pb-20 md:pt-40 md:pb-24">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                        {/* Left copy */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="md:col-span-8 lg:col-span-7"
                        >
                            <p className="text-[10px] md:text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-400 mb-5">
                                AFTERMOVIE · VIDÉO ÉVÉNEMENTIELLE · PARTOUT EN FRANCE
                            </p>

                            <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] font-bold tracking-tight leading-[1.06] text-white">
                                Votre événement
                                <br />
                                dure un jour. Son
                                <br />
                                aftermovie,{' '}
                                <span className="font-[family-name:var(--font-handwritten)] font-normal text-6xl sm:text-7xl md:text-[5rem] text-[#E3D5CA] leading-[0.8] inline-block align-baseline">
                                    des années.
                                </span>
                            </h1>

                            <p className="text-neutral-300 text-sm md:text-base max-w-md leading-relaxed mt-6">
                                Séminaires, soirées d&apos;entreprise, lancements, événements
                                sportifs. Un film qui donne envie d&apos;y être, livré rapidement.
                            </p>

                            <div className="flex flex-wrap items-center gap-3 mt-8">
                                <a
                                    href="#devis"
                                    className="group bg-[#E3D5CA] text-neutral-950 px-6 py-3 rounded-full text-sm font-semibold hover:bg-white hover:scale-[1.02] transition-all duration-300 inline-flex items-center gap-2 shadow-[0_0_24px_rgba(227,213,202,0.25)]"
                                >
                                    <span>Demander un devis</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                </a>
                                <a
                                    href="tel:+33638183727"
                                    className="bg-black/45 backdrop-blur-sm text-white px-6 py-3 rounded-full text-sm font-medium border border-white/20 hover:bg-white/10 hover:border-white/50 transition-all duration-300"
                                >
                                    Appeler
                                </a>
                            </div>
                        </motion.div>

                        {/* Right Video Play Trigger */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="md:col-span-4 lg:col-span-5 flex md:justify-end"
                        >
                            <button
                                type="button"
                                onClick={() => setActiveVideoId(HERO_VIDEO_ID)}
                                className="group flex items-center justify-center cursor-pointer focus:outline-none"
                                aria-label="Lire l'aftermovie"
                            >
                                <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#E3D5CA] group-hover:border-[#E3D5CA] transition-all duration-300 shadow-2xl">
                                    <Play className="w-6 h-6 text-white fill-white ml-0.5 group-hover:text-neutral-950 group-hover:fill-neutral-950 transition-colors" />
                                </span>
                            </button>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Réalisations */}
            <section id="realisations" className="scroll-mt-20 py-20 md:py-24">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E3D5CA]/80 mb-2">
                        RÉALISATIONS
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight uppercase mb-10">
                        DES MOMENTS QUI RESTENT
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {featuredProjects.map((project, index) => (
                            <motion.button
                                key={project.id}
                                type="button"
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.45, delay: index * 0.08 }}
                                onClick={() => setActiveVideoId(project.videoId)}
                                className="group relative aspect-[16/10] rounded-2xl overflow-hidden cursor-pointer border border-white/10 bg-neutral-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3D5CA]"
                            >
                                <ProjectThumbnail
                                    src={project.image}
                                    alt={project.title}
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />

                                {/* Top-right play badge */}
                                <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:bg-[#E3D5CA] group-hover:border-[#E3D5CA] transition-colors">
                                    <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5 group-hover:text-neutral-950 group-hover:fill-neutral-950 transition-colors" />
                                </span>

                                {/* Bottom overlay */}
                                <div className="absolute bottom-0 inset-x-0 p-5">
                                    <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#E3D5CA]/90 mb-1">
                                        {project.category}
                                    </span>
                                    <h3 className="text-lg font-bold text-white leading-tight group-hover:text-[#E3D5CA] transition-colors">
                                        {project.title}
                                    </h3>
                                </div>
                            </motion.button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits — 4 cards */}
            <section className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E3D5CA]/80 mb-2">
                        POURQUOI UN AFTERMOVIE
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight uppercase mb-10">
                        UN FILM, QUATRE USAGES
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {BENEFITS.map((item) => (
                            <div
                                key={item.num}
                                className="bg-[#111111] border border-white/[0.07] rounded-2xl p-7 hover:border-[#E3D5CA]/25 transition-colors"
                            >
                                <span className="block text-[11px] font-mono text-[#E3D5CA]/70 mb-3">
                                    {item.num}
                                </span>
                                <h3 className="text-lg font-bold text-white mb-2.5 leading-snug">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-neutral-400 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E3D5CA]/80 mb-2">
                        COMMENT ÇA SE PASSE
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight uppercase mb-10">
                        VOUS PROFITEZ, JE FILME
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {PROCESS_STEPS.map((step) => (
                            <div
                                key={step.num}
                                className="bg-[#111111] border border-white/[0.07] rounded-2xl p-7"
                            >
                                <span className="block text-3xl font-light font-mono text-[#E3D5CA]/55 mb-5">
                                    {step.num}
                                </span>
                                <h3 className="text-base font-bold text-white mb-2">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-neutral-400 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Included deliverables pills */}
                    <div className="flex flex-wrap gap-2 mt-6">
                        {DELIVERABLE_TAGS.map((tag) => (
                            <span
                                key={tag}
                                className="px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/[0.08] text-xs text-neutral-400"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* About — Derrière la caméra */}
            <section className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
                        <div className="md:col-span-5">
                            <div className="relative aspect-[4/4.3] rounded-2xl overflow-hidden border border-white/10 bg-neutral-900">
                                <Image
                                    src="/contact-portrait.jpg"
                                    alt="Etienne — Vidéaste et photographe Vision Plug"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 40vw"
                                    quality={85}
                                    className="object-cover -scale-x-100"
                                />
                            </div>
                        </div>

                        <div className="md:col-span-7">
                            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E3D5CA]/80 mb-2">
                                À PROPOS
                            </p>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight uppercase mb-6">
                                DERRIÈRE LA CAMÉRA
                            </h2>

                            <div className="space-y-4 text-neutral-300 text-sm md:text-base leading-relaxed max-w-xl">
                                <p>
                                    Je suis Etienne, vidéaste et photographe, avec plus de 5 ans
                                    d&apos;expérience dans la création de contenu audiovisuel.
                                </p>
                                <p>
                                    Je filme et je monte moi-même chaque événement : un seul
                                    interlocuteur, du brief à la livraison.
                                </p>
                            </div>

                            <p className="font-[family-name:var(--font-handwritten)] text-5xl md:text-6xl text-[#E3D5CA] mt-6 leading-none">
                                Etienne
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="scroll-mt-20 py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E3D5CA]/80 mb-2">
                        QUESTIONS FRÉQUENTES
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight uppercase mb-10">
                        FAQ
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                        {FAQ_ITEMS.map((item, idx) => {
                            const isOpen = openFaqIndices.includes(idx);
                            return (
                                <div
                                    key={item.question}
                                    className="border-t border-white/10 py-6"
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleFaq(idx)}
                                        className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group"
                                        aria-expanded={isOpen}
                                    >
                                        <span className="text-sm md:text-base font-semibold text-white group-hover:text-[#E3D5CA] transition-colors">
                                            {item.question}
                                        </span>
                                        <Plus
                                            className={`w-4 h-4 text-neutral-400 shrink-0 mt-1 transition-transform duration-300 ${
                                                isOpen ? 'rotate-45 text-[#E3D5CA]' : ''
                                            }`}
                                        />
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.25 }}
                                                className="overflow-hidden"
                                            >
                                                <p className="text-xs md:text-sm text-neutral-400 leading-relaxed pt-3 pr-6">
                                                    {item.answer}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Lead Capture Form Card */}
            <section id="devis" className="scroll-mt-20 py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <div className="bg-[#111111] border border-white/[0.08] rounded-3xl p-7 sm:p-10 md:p-14">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                            {/* Left copy */}
                            <div className="lg:col-span-5">
                                <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E3D5CA]/80 mb-3">
                                    VOTRE ÉVÉNEMENT
                                </p>
                                <h2 className="text-3xl md:text-4xl font-bold tracking-tight uppercase leading-[1.08] mb-5">
                                    OBTENEZ VOTRE DEVIS
                                </h2>
                                <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
                                    Indiquez la date, le lieu et vos attentes : je vous confirme ma
                                    disponibilité et je vous envoie une proposition sur mesure sous
                                    24 h ouvrées.
                                </p>

                                <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-neutral-400 mt-8">
                                    <span className="inline-flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#E3D5CA]" />
                                        Devis gratuit
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#E3D5CA]" />
                                        Sans engagement
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#E3D5CA]" />
                                        Partout en France
                                    </span>
                                </div>
                            </div>

                            {/* Right Form */}
                            <div className="lg:col-span-7">
                                <form onSubmit={handleSubmit} className="space-y-3.5">
                                    {/* Honeypot anti-spam */}
                                    <div className="sr-only" aria-hidden="true">
                                        <label htmlFor="ev-website">Site web</label>
                                        <input
                                            id="ev-website"
                                            type="text"
                                            name="website"
                                            tabIndex={-1}
                                            autoComplete="off"
                                            value={formState.website}
                                            onChange={(e) =>
                                                setFormState({ ...formState, website: e.target.value })
                                            }
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                        <input
                                            type="text"
                                            aria-label="Nom"
                                            placeholder="Nom *"
                                            maxLength={120}
                                            required
                                            value={formState.name}
                                            onChange={(e) =>
                                                setFormState({ ...formState, name: e.target.value })
                                            }
                                            className="w-full rounded-xl bg-[#191919] border border-white/[0.08] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E3D5CA]/60 transition-colors"
                                        />
                                        <input
                                            type="text"
                                            aria-label="Organisation"
                                            placeholder="Organisation"
                                            maxLength={160}
                                            value={formState.company}
                                            onChange={(e) =>
                                                setFormState({ ...formState, company: e.target.value })
                                            }
                                            className="w-full rounded-xl bg-[#191919] border border-white/[0.08] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E3D5CA]/60 transition-colors"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                        <input
                                            type="email"
                                            aria-label="E-mail"
                                            placeholder="E-mail *"
                                            maxLength={254}
                                            required
                                            value={formState.email}
                                            onChange={(e) =>
                                                setFormState({ ...formState, email: e.target.value })
                                            }
                                            className="w-full rounded-xl bg-[#191919] border border-white/[0.08] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E3D5CA]/60 transition-colors"
                                        />
                                        <input
                                            type="tel"
                                            aria-label="Téléphone"
                                            placeholder="Téléphone"
                                            maxLength={40}
                                            value={formState.phone}
                                            onChange={(e) =>
                                                setFormState({ ...formState, phone: e.target.value })
                                            }
                                            className="w-full rounded-xl bg-[#191919] border border-white/[0.08] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E3D5CA]/60 transition-colors"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                        <div className="relative">
                                            <select
                                                aria-label="Type d'événement"
                                                value={formState.videoType}
                                                onChange={(e) =>
                                                    setFormState({
                                                        ...formState,
                                                        videoType: e.target.value,
                                                    })
                                                }
                                                className={`w-full appearance-none rounded-xl bg-[#191919] border border-white/[0.08] px-4 py-3 pr-10 text-sm focus:outline-none focus:border-[#E3D5CA]/60 transition-colors ${
                                                    formState.videoType
                                                        ? 'text-white'
                                                        : 'text-neutral-500'
                                                }`}
                                            >
                                                <option value="">Type d&apos;événement</option>
                                                {EVENT_TYPES.map((type) => (
                                                    <option
                                                        key={type}
                                                        value={type}
                                                        className="bg-[#191919] text-white"
                                                    >
                                                        {type}
                                                    </option>
                                                ))}
                                            </select>
                                            <ChevronDown className="w-4 h-4 text-neutral-500 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                                        </div>

                                        <input
                                            type="text"
                                            aria-label="Date de l'événement"
                                            placeholder="Date de l'événement"
                                            maxLength={120}
                                            value={formState.desiredDate}
                                            onChange={(e) =>
                                                setFormState({
                                                    ...formState,
                                                    desiredDate: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-xl bg-[#191919] border border-white/[0.08] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E3D5CA]/60 transition-colors"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                        <input
                                            type="text"
                                            aria-label="Lieu"
                                            placeholder="Lieu"
                                            maxLength={160}
                                            value={formState.location}
                                            onChange={(e) =>
                                                setFormState({
                                                    ...formState,
                                                    location: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-xl bg-[#191919] border border-white/[0.08] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E3D5CA]/60 transition-colors"
                                        />

                                        <div className="relative">
                                            <select
                                                aria-label="Nombre de participants"
                                                value={formState.attendees}
                                                onChange={(e) =>
                                                    setFormState({
                                                        ...formState,
                                                        attendees: e.target.value,
                                                    })
                                                }
                                                className={`w-full appearance-none rounded-xl bg-[#191919] border border-white/[0.08] px-4 py-3 pr-10 text-sm focus:outline-none focus:border-[#E3D5CA]/60 transition-colors ${
                                                    formState.attendees
                                                        ? 'text-white'
                                                        : 'text-neutral-500'
                                                }`}
                                            >
                                                <option value="">Nombre de participants</option>
                                                {ATTENDEE_RANGES.map((range) => (
                                                    <option
                                                        key={range}
                                                        value={range}
                                                        className="bg-[#191919] text-white"
                                                    >
                                                        {range}
                                                    </option>
                                                ))}
                                            </select>
                                            <ChevronDown className="w-4 h-4 text-neutral-500 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                                        </div>
                                    </div>

                                    <div className="relative">
                                        <select
                                            aria-label="Budget approximatif (facultatif)"
                                            value={formState.budget}
                                            onChange={(e) =>
                                                setFormState({
                                                    ...formState,
                                                    budget: e.target.value,
                                                })
                                            }
                                            className={`w-full appearance-none rounded-xl bg-[#191919] border border-white/[0.08] px-4 py-3 pr-10 text-sm focus:outline-none focus:border-[#E3D5CA]/60 transition-colors ${
                                                formState.budget ? 'text-white' : 'text-neutral-500'
                                            }`}
                                        >
                                            <option value="">
                                                Budget approximatif (facultatif)
                                            </option>
                                            {BUDGET_RANGES.map((range) => (
                                                <option
                                                    key={range}
                                                    value={range}
                                                    className="bg-[#191919] text-white"
                                                >
                                                    {range}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown className="w-4 h-4 text-neutral-500 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                                    </div>

                                    <textarea
                                        aria-label="Parlez-moi de votre événement"
                                        placeholder="Parlez-moi de votre événement *"
                                        rows={4}
                                        minLength={5}
                                        maxLength={5000}
                                        required
                                        value={formState.message}
                                        onChange={(e) =>
                                            setFormState({ ...formState, message: e.target.value })
                                        }
                                        className="w-full rounded-xl bg-[#191919] border border-white/[0.08] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E3D5CA]/60 transition-colors resize-none"
                                    />

                                    <button
                                        type="submit"
                                        disabled={status.loading}
                                        className="group w-full bg-[#E3D5CA] text-neutral-950 font-semibold py-3.5 rounded-full text-sm hover:bg-white transition-all duration-300 inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                                    >
                                        <span>
                                            {status.loading
                                                ? 'Envoi en cours...'
                                                : 'Recevoir mon devis'}
                                        </span>
                                        {!status.loading && (
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        )}
                                    </button>

                                    {status.success && (
                                        <div className="flex items-center gap-2.5 text-sm text-green-400 bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                                            <span>
                                                Demande envoyée ! Je reviens vers vous très
                                                rapidement avec une proposition adaptée à votre
                                                événement.
                                            </span>
                                        </div>
                                    )}

                                    {status.error && (
                                        <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                                            {status.error}
                                        </div>
                                    )}
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Minimal Landing Footer */}
            <footer className="border-t border-white/[0.08] py-8">
                <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
                    <a href="#top" className="relative block w-12 h-12 shrink-0">
                        <Image
                            src="/logo-white.png"
                            alt="Vision Plug"
                            fill
                            sizes="48px"
                            className="object-contain"
                        />
                    </a>

                    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                        <a
                            href="https://www.instagram.com/_vision_plug/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#E3D5CA] transition-colors"
                        >
                            Instagram
                        </a>
                        <span>·</span>
                        <a
                            href="https://www.linkedin.com/in/etienne-lavigne-76024519a/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#E3D5CA] transition-colors"
                        >
                            LinkedIn
                        </a>
                        <span>·</span>
                        <a
                            href="mailto:vision.production34000@gmail.com"
                            className="hover:text-[#E3D5CA] transition-colors"
                        >
                            vision.production34000@gmail.com
                        </a>
                        <span>·</span>
                        <a
                            href="tel:+33638183727"
                            className="hover:text-[#E3D5CA] transition-colors"
                        >
                            +33 6 38 18 37 27
                        </a>
                    </div>

                    <div>&copy; {new Date().getFullYear()} VisionPlug</div>
                </div>
            </footer>

            {/* Video Lightbox Modal */}
            <AnimatePresence>
                {activeVideoId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-8"
                        onClick={() => setActiveVideoId(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.94, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.94, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                type="button"
                                onClick={() => setActiveVideoId(null)}
                                aria-label="Fermer la vidéo"
                                className="absolute top-3 right-3 z-10 p-2 bg-black/60 hover:bg-white/20 rounded-full text-white transition-colors cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1&rel=0`}
                                title="Lecteur vidéo YouTube"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="w-full h-full"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
