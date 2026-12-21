'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Plus, X, ChevronDown, CheckCircle2 } from 'lucide-react';
import { projects } from '@/data/projects';
import ProjectThumbnail from '@/components/ProjectThumbnail';

const HERO_VIDEO_ID = 'VQ7Sugp3j9U'; // Présentation Solution digitale (Commercial)

interface FeaturedVideo {
    id: string | number;
    title: string;
    category: string;
    videoId: string;
    image: string;
}

const FEATURED_TOP_IDS = [14, 1]; // Présentation Solution digitale, Basketball (2 grandes cartes en haut)
const FEATURED_MIDDLE_IDS = [13, 11, 23]; // Film d'entreprise, Bâtiment d'Entreprise, Reportage Terrain
const EXTRA_CORPORATE_VIDEOS: FeaturedVideo[] = [
    {
        id: 'synox-interview',
        title: 'Interview métier',
        category: 'Interview',
        videoId: 'rGdYV0-xYew',
        image: 'https://img.youtube.com/vi/rGdYV0-xYew/maxresdefault.jpg',
    },
    {
        id: 'demo-pilotage-energetique',
        title: 'Démo pilotage énergétique',
        category: 'Commercial',
        videoId: 'C1_pT62PwM0',
        image: 'https://i.ytimg.com/vi/C1_pT62PwM0/maxres2.jpg',
    },
];
const LAST_PROJECT_ID = 3; // Kinésithérapeute (toujours en dernier)

const BENEFITS = [
    {
        num: '01',
        title: 'Vendre',
        description:
            'Une vidéo pour votre site, vos salons et vos rendez-vous commerciaux, qui explique ce que vous faites en deux minutes.',
    },
    {
        num: '02',
        title: 'Recruter',
        description:
            "Des extraits courts pour LinkedIn et vos offres d'emploi, qui montrent vos équipes et votre quotidien.",
    },
    {
        num: '03',
        title: 'Rassurer',
        description:
            'Vos collaborateurs et vos clients parlent pour vous, face caméra, sans script à réciter.',
    },
];

const PROCESS_STEPS = [
    {
        num: '01',
        title: 'Échange de 15 minutes',
        description:
            'Vos objectifs, votre public, vos contraintes. Devis envoyé sous 24 à 48 h.',
    },
    {
        num: '02',
        title: 'Préparation et tournage',
        description:
            "Repérage, questions d'interview, une demi-journée ou une journée sur place.",
    },
    {
        num: '03',
        title: 'Montage et livraison',
        description:
            'Première version livrée rapidement, retours inclus et exports adaptés à tous vos canaux.',
    },
];

const DELIVERABLE_TAGS = [
    'Préparation',
    'Tournage',
    'Prise de son',
    'Montage',
    'Étalonnage',
    'Musique libre de droits',
    'Version longue + formats courts',
    'Drone (option)',
    'Déplacement en France',
];

const FAQ_ITEMS = [
    {
        question: "Combien coûte un film d'entreprise ?",
        answer:
            'Chaque projet est chiffré sur mesure, selon la durée de tournage et le nombre de vidéos. Décrivez votre projet, vous recevez votre devis sous 24 à 48 h.',
    },
    {
        question: 'Vous vous déplacez ?',
        answer: 'Oui, partout en France.',
    },
    {
        question: "Nos équipes ne sont pas à l'aise devant la caméra.",
        answer:
            "C'est tout à fait normal ! Je vous aide à préparer les échanges en amont et je prends le temps de mettre vos équipes à l'aise le jour du tournage : rien à apprendre par cœur, on procède comme une discussion naturelle.",
    },
    {
        question: "Et les droits d'utilisation ?",
        answer:
            'Vous diffusez la vidéo sur tous vos canaux, sans limite de durée.',
    },
];

const VIDEO_TYPES = [
    "Film d'entreprise",
    'Présentation métier',
    'Vidéo de recrutement',
    'Témoignage client',
    'Présentation solution / produit',
    'Événement / Aftermovie',
    'Autre',
];

const BUDGET_RANGES = [
    'Moins de 1 500 €',
    '1 500 € – 3 000 €',
    '3 000 € – 5 000 €',
    'Plus de 5 000 €',
    'À définir ensemble',
];

export default function FilmEntrepriseLanding() {
    const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
    const [openFaqIndices, setOpenFaqIndices] = useState<number[]>([0, 1, 2, 3]);

    const [formState, setFormState] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        videoType: '',
        desiredDate: '',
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

    const featuredProjects: FeaturedVideo[] = [
        ...FEATURED_TOP_IDS.map((id) => projects.find((p) => p.id === id)).filter(
            (p): p is (typeof projects)[number] => Boolean(p)
        ),
        ...FEATURED_MIDDLE_IDS.map((id) => projects.find((p) => p.id === id)).filter(
            (p): p is (typeof projects)[number] => Boolean(p)
        ),
        ...EXTRA_CORPORATE_VIDEOS,
        ...[projects.find((p) => p.id === LAST_PROJECT_ID)].filter(
            (p): p is (typeof projects)[number] => Boolean(p)
        ),
    ];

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
                    source: "Landing Film d'entreprise",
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
                        src="/vignette-solution-digitale.jpg"
                        alt="Tournage de film d'entreprise"
                        fill
                        priority
                        quality={85}
                        sizes="100vw"
                        className="object-cover object-[58%_20%]"
                    />
                    {/* Directional dark scrims matching the editorial dark look */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/75 to-[#080808]/35" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/55" />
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
                                FILM D&apos;ENTREPRISE · VIDÉO CORPORATE · PARTOUT EN FRANCE
                            </p>

                            <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] font-bold tracking-tight leading-[1.05] text-white">
                                Le film qui montre ce
                                <br />
                                que votre entreprise
                                <span className="block font-[family-name:var(--font-handwritten)] font-normal text-6xl sm:text-7xl md:text-[5.5rem] text-[#E3D5CA] leading-[0.82] mt-1">
                                    fait vraiment.
                                </span>
                            </h1>

                            <p className="text-neutral-300 text-sm md:text-base max-w-md leading-relaxed mt-6">
                                Film d&apos;entreprise, présentation métier, vidéo de recrutement.
                                Tournage et montage clés en main, de l&apos;idée à la diffusion.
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
                                aria-label="Lire la vidéo"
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
                        DES FILMS QUI TRAVAILLENT POUR VOUS
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
                        {featuredProjects.map((project, index) => {
                            const isFeaturedTop = index < 2;
                            return (
                                <motion.button
                                    key={project.id}
                                    type="button"
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.45, delay: index * 0.06 }}
                                    onClick={() => setActiveVideoId(project.videoId)}
                                    className={`group relative aspect-[16/10] rounded-2xl overflow-hidden cursor-pointer border border-white/10 bg-neutral-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3D5CA] ${
                                        isFeaturedTop ? 'md:col-span-3' : 'md:col-span-2'
                                    }`}
                                >
                                    <ProjectThumbnail
                                        src={project.image}
                                        alt={project.title}
                                        sizes={
                                            isFeaturedTop
                                                ? '(max-width: 768px) 100vw, 50vw'
                                                : '(max-width: 768px) 100vw, 33vw'
                                        }
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />

                                    {/* Top-right play badge */}
                                    <span
                                        className={`absolute top-3.5 right-3.5 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:bg-[#E3D5CA] group-hover:border-[#E3D5CA] transition-colors ${
                                            isFeaturedTop ? 'w-10 h-10' : 'w-8 h-8'
                                        }`}
                                    >
                                        <Play
                                            className={`text-white fill-white ml-0.5 group-hover:text-neutral-950 group-hover:fill-neutral-950 transition-colors ${
                                                isFeaturedTop ? 'w-4 h-4' : 'w-3 h-3'
                                            }`}
                                        />
                                    </span>

                                    {/* Bottom overlay */}
                                    <div
                                        className={`absolute bottom-0 inset-x-0 ${
                                            isFeaturedTop ? 'p-6' : 'p-4'
                                        }`}
                                    >
                                        <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#E3D5CA]/90 mb-1">
                                            {project.category}
                                        </span>
                                        <h3
                                            className={`font-bold text-white leading-tight group-hover:text-[#E3D5CA] transition-colors ${
                                                isFeaturedTop ? 'text-xl md:text-2xl' : 'text-base'
                                            }`}
                                        >
                                            {project.title}
                                        </h3>
                                    </div>
                                </motion.button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E3D5CA]/80 mb-2">
                        CE QUE ÇA VOUS APPORTE
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight uppercase mb-10">
                        UNE VIDÉO, PLUSIEURS USAGES
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {BENEFITS.map((item) => (
                            <div
                                key={item.num}
                                className="bg-[#111111] border border-white/[0.07] rounded-2xl p-7 hover:border-[#E3D5CA]/25 transition-colors"
                            >
                                <span className="block text-[11px] font-mono text-[#E3D5CA]/70 mb-3">
                                    {item.num}
                                </span>
                                <h3 className="text-lg font-bold text-white mb-2.5">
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
                        SIMPLE, DE A À Z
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
                                    Je tourne et je monte moi-même chaque projet : un seul
                                    interlocuteur, du premier appel à la livraison.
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
                                    LANCER UN PROJET
                                </p>
                                <h2 className="text-3xl md:text-4xl font-bold tracking-tight uppercase leading-[1.08] mb-5">
                                    PARLEZ-MOI DE VOTRE PROJET
                                </h2>
                                <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
                                    Quelques lignes suffisent. Je vous réponds rapidement (sous 24 h
                                    ouvrées) avec des questions ou une première proposition.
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
                                        Réponse rapide
                                    </span>
                                </div>
                            </div>

                            {/* Right Form */}
                            <div className="lg:col-span-7">
                                <form onSubmit={handleSubmit} className="space-y-3.5">
                                    {/* Honeypot anti-spam */}
                                    <div className="sr-only" aria-hidden="true">
                                        <label htmlFor="lp-website">Site web</label>
                                        <input
                                            id="lp-website"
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
                                            aria-label="Entreprise"
                                            placeholder="Entreprise"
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
                                                aria-label="Type de vidéo"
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
                                                <option value="">Type de vidéo</option>
                                                {VIDEO_TYPES.map((type) => (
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
                                            aria-label="Date souhaitée"
                                            placeholder="Date souhaitée"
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
                                        aria-label="Votre projet en quelques mots"
                                        placeholder="Votre projet en quelques mots *"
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
                                                : 'Envoyer ma demande'}
                                        </span>
                                        {!status.loading && (
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        )}
                                    </button>

                                    {status.success && (
                                        <div className="flex items-center gap-2.5 text-sm text-green-400 bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                                            <span>
                                                Demande envoyée avec succès ! Je reviens vers vous
                                                très rapidement.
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
