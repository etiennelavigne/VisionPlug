'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Plus, X, ChevronDown, CheckCircle2 } from 'lucide-react';
import ProjectThumbnail from '@/components/ProjectThumbnail';

interface SocialExample {
    id: string;
    tag: string;
    title: string;
    videoId: string;
    image: string;
}

const SOCIAL_EXAMPLES: SocialExample[] = [
    // Ligne 1
    {
        id: 'prise-de-parole',
        tag: 'Expertise',
        title: 'Prise de parole',
        videoId: 'mI4VZE7RBkI',
        image: 'https://i.ytimg.com/vi/mI4VZE7RBkI/oar2.jpg',
    },
    {
        id: 'nouveaux-arrivants-10',
        tag: 'Marque employeur',
        title: 'Nouveaux arrivants #10',
        videoId: 'MqcOxabuh3E',
        image: 'https://i.ytimg.com/vi/MqcOxabuh3E/maxresdefault.jpg',
    },
    {
        id: 'presentation-metier',
        tag: 'Recrutement',
        title: 'Présentation métier',
        videoId: 'CH6dEwTGp70',
        image: 'https://i.ytimg.com/vi/CH6dEwTGp70/maxres3.jpg',
    },
    // Ligne 2
    {
        id: 'journee-evenement',
        tag: 'Culture',
        title: "Journée d'événement",
        videoId: 'Kuj7lWGmTqA',
        image: 'https://i.ytimg.com/vi/Kuj7lWGmTqA/oar2.jpg',
    },
    {
        id: 'interview-takotak',
        tag: 'Interview',
        title: 'Interview Takotak',
        videoId: '7OT4aw8plQI',
        image: 'https://i.ytimg.com/vi/7OT4aw8plQI/maxres1.jpg',
    },
    {
        id: 'actualites-decryptees',
        tag: 'Actualité',
        title: 'Décryptage métier',
        videoId: '3cb0XYBFCjI',
        image: 'https://i.ytimg.com/vi/3cb0XYBFCjI/oar2.jpg',
    },
    // Ligne 3
    {
        id: 'micro-trottoir',
        tag: 'Terrain',
        title: 'Micro-trottoir salon',
        videoId: '1d1JRKfGdc0',
        image: 'https://i.ytimg.com/vi/1d1JRKfGdc0/oar2.jpg',
    },
    {
        id: 'nouveaux-arrivants',
        tag: 'Marque employeur',
        title: 'Nouveaux arrivants #08',
        videoId: 'mrFGcWeL7hs',
        image: 'https://i.ytimg.com/vi/mrFGcWeL7hs/oar2.jpg',
    },
    {
        id: 'interview-salon',
        tag: 'Événement',
        title: 'Interview salon',
        videoId: 'KT1MX-7MUFA',
        image: 'https://i.ytimg.com/vi/KT1MX-7MUFA/maxres2.jpg',
    },
];

const PROCESS_STEPS = [
    {
        num: '01',
        title: 'Atelier idées',
        description:
            'On choisit ensemble 5 à 8 sujets : expertise, coulisses, équipe, produits.',
    },
    {
        num: '02',
        title: 'Tournage',
        description:
            "Une demi-journée chez vous, toutes les vidéos d'un coup, sans bloquer vos équipes.",
    },
    {
        num: '03',
        title: 'Livraison',
        description:
            'Vidéos montées, sous-titrées, au format 9:16, prêtes à publier rapidement.',
    },
];

const OFFERS = [
    {
        eyebrow: 'Ponctuel',
        title: 'Un tournage',
        recommended: false,
        subtitle:
            'Pour tester, ou pour un temps fort : lancement, recrutement, événement.',
        features: [
            'Atelier idées',
            '½ journée de tournage',
            '5 à 8 vidéos verticales',
            'Sous-titres et musique',
        ],
    },
    {
        eyebrow: 'Mensuel',
        title: 'Un tournage par mois',
        recommended: true,
        subtitle: 'Pour publier toutes les semaines sans y penser.',
        features: [
            'Tout le ponctuel, chaque mois',
            'Planning de publication',
            'Bilan des vidéos qui marchent le mieux',
            'Formats 9:16 et 1:1',
        ],
    },
];

const FAQ_ITEMS = [
    {
        question: 'Combien de vidéos par tournage ?',
        answer: 'En général 5 à 8 vidéos par demi-journée.',
    },
    {
        question: 'Quel budget prévoir ?',
        answer: 'Sur devis, selon le nombre de vidéos et la fréquence.',
    },
    {
        question: "Et si on n'a pas d'idées ?",
        answer:
            "C'est le but de l'atelier : vous repartez avec une liste de sujets concrets.",
    },
    {
        question: "Nos équipes ne sont pas à l'aise devant la caméra.",
        answer:
            "C'est tout à fait normal ! Je vous aide à préparer les sujets en amont et je mets chacun à l'aise pendant le tournage : rien à apprendre par cœur, on procède de façon naturelle.",
    },
];

const SOCIAL_NETWORKS = [
    'Instagram Reels',
    'YouTube Shorts',
    'LinkedIn',
    'Multi-plateformes (Reels, Shorts, LinkedIn)',
];

const FREQUENCIES = [
    'Ponctuel (1 tournage)',
    'Mensuel (1 tournage / mois)',
    'Trimestriel',
    'À définir ensemble',
];

const BUDGET_RANGES = [
    'Moins de 1 000 €',
    '1 000 € – 2 000 €',
    '2 000 € – 3 500 €',
    'Plus de 3 500 €',
    'À définir ensemble',
];

export default function ReseauxSociauxLanding() {
    const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
    const [openFaqIndices, setOpenFaqIndices] = useState<number[]>([0, 1, 2, 3]);

    const [formState, setFormState] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        networks: '',
        frequency: '',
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
                    source: 'Landing Réseaux Sociaux',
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
                    networks: '',
                    frequency: '',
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

    const heroLeftPhone = SOCIAL_EXAMPLES.find((item) => item.id === 'journee-evenement')!; // Kick-off
    const heroCenterPhone = SOCIAL_EXAMPLES.find((item) => item.id === 'prise-de-parole')!; // Prise de parole
    const heroRightPhone = SOCIAL_EXAMPLES.find((item) => item.id === 'presentation-metier')!; // Valentin

    return (
        <div
            id="top"
            className="min-h-screen bg-[#080808] text-white font-[family-name:var(--font-geist-sans)] selection:bg-[#E3D5CA] selection:text-neutral-950 overflow-x-hidden"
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
                            href="#exemples"
                            className="hidden sm:inline-block text-neutral-300 hover:text-white transition-colors"
                        >
                            Exemples
                        </a>
                        <a
                            href="#faq"
                            className="hidden sm:inline-block text-neutral-300 hover:text-white transition-colors"
                        >
                            FAQ
                        </a>
                        <a
                            href="#tournage"
                            className="bg-[#E3D5CA] text-neutral-950 px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-white transition-all duration-300 inline-flex items-center gap-1.5 shadow-[0_0_20px_rgba(227,213,202,0.2)]"
                        >
                            <span>Planifier un tournage</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                    </nav>
                </div>
            </header>

            {/* Hero Section with 3 Fanned Vertical Phone Mockups */}
            <section className="relative min-h-[90vh] flex items-center pt-28 pb-16 md:pt-32 md:pb-20">
                {/* Subtle ambient glow */}
                <div
                    className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 w-[42rem] h-[42rem] rounded-full bg-[#E3D5CA]/[0.06] blur-3xl"
                    aria-hidden="true"
                />

                <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
                        {/* Left Copy */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="lg:col-span-6"
                        >
                            <p className="text-[10px] md:text-xs font-mono uppercase tracking-[0.22em] text-neutral-400 mb-5">
                                REELS · SHORTS · LINKEDIN · PARTOUT EN FRANCE
                            </p>

                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.03] text-white">
                                Des vidéos
                                <br />
                                courtes qui font
                                <br />
                                parler de votre
                                <br />
                                entreprise,
                                <span className="block font-[family-name:var(--font-handwritten)] font-normal text-6xl sm:text-7xl md:text-[5.75rem] text-[#E3D5CA] leading-[0.82] mt-1">
                                    chaque mois.
                                </span>
                            </h1>

                            <p className="text-neutral-300 text-sm md:text-base max-w-lg leading-relaxed mt-6">
                                Une demi-journée de tournage, plusieurs vidéos verticales prêtes à
                                publier. Idées, tournage, montage et sous-titres compris.
                            </p>

                            <div className="flex flex-wrap items-center gap-3 mt-8">
                                <a
                                    href="#tournage"
                                    className="group bg-[#E3D5CA] text-neutral-950 px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-white hover:scale-[1.02] transition-all duration-300 inline-flex items-center gap-2 shadow-[0_0_24px_rgba(227,213,202,0.25)]"
                                >
                                    <span>Planifier un tournage</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                </a>
                                <a
                                    href="#exemples"
                                    className="bg-white/5 backdrop-blur-sm text-white px-7 py-3.5 rounded-full text-sm font-medium border border-white/15 hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                                >
                                    Voir les exemples
                                </a>
                            </div>
                        </motion.div>

                        {/* Right 3-Phone Fanned Vertical Composition */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.15 }}
                            className="lg:col-span-6 flex items-center justify-center lg:justify-end"
                        >
                            <div className="relative w-full max-w-[580px] h-[440px] sm:h-[520px] flex items-center justify-center">
                                {/* Left Tilted Phone */}
                                <button
                                    type="button"
                                    onClick={() => setActiveVideoId(heroLeftPhone.videoId)}
                                    aria-label={`Lire ${heroLeftPhone.title}`}
                                    className="group absolute left-0 sm:left-1 top-1/2 -translate-y-1/2 -rotate-[6deg] w-[165px] sm:w-[215px] aspect-[9/16] rounded-[1.75rem] overflow-hidden border-2 border-white/20 bg-neutral-900 shadow-2xl opacity-95 hover:opacity-100 hover:-translate-y-[53%] hover:z-30 transition-all duration-500 cursor-pointer z-10"
                                >
                                    <ProjectThumbnail
                                        src={heroLeftPhone.image}
                                        alt={heroLeftPhone.title}
                                        priority
                                        sizes="440px"
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                                    <div className="absolute bottom-3.5 inset-x-3.5 text-left">
                                        <p className="text-[11px] font-medium text-white truncate">
                                            {heroLeftPhone.title}
                                        </p>
                                    </div>
                                </button>

                                {/* Right Tilted Phone */}
                                <button
                                    type="button"
                                    onClick={() => setActiveVideoId(heroRightPhone.videoId)}
                                    aria-label={`Lire ${heroRightPhone.title}`}
                                    className="group absolute right-0 sm:right-1 top-1/2 -translate-y-1/2 rotate-[6deg] w-[165px] sm:w-[215px] aspect-[9/16] rounded-[1.75rem] overflow-hidden border-2 border-white/20 bg-neutral-900 shadow-2xl opacity-95 hover:opacity-100 hover:-translate-y-[53%] hover:z-30 transition-all duration-500 cursor-pointer z-10"
                                >
                                    <ProjectThumbnail
                                        src={heroRightPhone.image}
                                        alt={heroRightPhone.title}
                                        priority
                                        sizes="440px"
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                                    <div className="absolute bottom-3.5 inset-x-3.5 text-left">
                                        <p className="text-[11px] font-medium text-white truncate">
                                            {heroRightPhone.title}
                                        </p>
                                    </div>
                                </button>

                                {/* Center Main Phone */}
                                <button
                                    type="button"
                                    onClick={() => setActiveVideoId(heroCenterPhone.videoId)}
                                    aria-label={`Lire ${heroCenterPhone.title}`}
                                    className="group relative w-[200px] sm:w-[255px] aspect-[9/16] rounded-[2rem] overflow-hidden border-2 border-white/25 bg-neutral-900 shadow-[0_25px_70px_rgba(0,0,0,0.85)] hover:scale-[1.03] transition-all duration-500 cursor-pointer z-20"
                                >
                                    <ProjectThumbnail
                                        src={heroCenterPhone.image}
                                        alt={heroCenterPhone.title}
                                        priority
                                        sizes="520px"
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/15" />

                                    {/* Subtle Center Play Button */}
                                    <span className="absolute inset-0 flex items-center justify-center">
                                        <span className="w-14 h-14 rounded-full bg-black/45 backdrop-blur-md border border-white/30 flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:scale-110 group-hover:bg-[#E3D5CA] group-hover:border-[#E3D5CA] transition-all duration-300">
                                            <Play className="w-5 h-5 text-white fill-white ml-0.5 group-hover:text-neutral-950 group-hover:fill-neutral-950 transition-colors" />
                                        </span>
                                    </span>

                                    <div className="absolute bottom-4 inset-x-4 text-left">
                                        <p className="text-xs font-semibold text-white">
                                            @votre_entreprise
                                        </p>
                                        <p className="text-[11px] text-neutral-300">
                                            {heroCenterPhone.title}
                                        </p>
                                    </div>
                                </button>

                                {/* Floating Badge Top-Right */}
                                <div className="absolute -top-3 -right-1 sm:right-0 z-30 rounded-xl bg-[#141414]/90 backdrop-blur-md border border-white/15 px-4 py-2.5 shadow-xl">
                                    <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                                        Format
                                    </span>
                                    <span className="text-xs sm:text-sm font-semibold text-white">
                                        9:16 · sous-titré
                                    </span>
                                </div>

                                {/* Floating Badge Bottom-Left */}
                                <div className="absolute -bottom-2 -left-1 sm:left-0 z-30 rounded-xl bg-[#141414]/90 backdrop-blur-md border border-white/15 px-4 py-2.5 shadow-xl">
                                    <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                                        5 à 8 vidéos
                                    </span>
                                    <span className="text-xs sm:text-sm font-semibold text-white">
                                        ½ journée
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Exemples — Formats verticaux */}
            <section id="exemples" className="scroll-mt-20 py-16 md:py-24 border-t border-white/[0.06]">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E3D5CA]/80 mb-2">
                        EXEMPLES
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight uppercase mb-10">
                        DES FORMATS QUI MARCHENT
                    </h2>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 md:gap-6">
                        {SOCIAL_EXAMPLES.map((item, index) => (
                            <motion.button
                                key={item.id}
                                type="button"
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.45, delay: index * 0.06 }}
                                onClick={() => setActiveVideoId(item.videoId)}
                                className="group relative aspect-[9/16] rounded-2xl overflow-hidden cursor-pointer border border-white/10 bg-neutral-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3D5CA]"
                            >
                                <ProjectThumbnail
                                    src={item.image}
                                    alt={item.title}
                                    sizes="(max-width: 640px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />

                                {/* Top-right play badge */}
                                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:bg-[#E3D5CA] group-hover:border-[#E3D5CA] transition-colors">
                                    <Play className="w-3 h-3 text-white fill-white ml-0.5 group-hover:text-neutral-950 group-hover:fill-neutral-950 transition-colors" />
                                </span>

                                {/* Bottom overlay */}
                                <div className="absolute bottom-0 inset-x-0 p-4">
                                    <span className="block text-[9px] font-mono uppercase tracking-[0.18em] text-[#E3D5CA]/90 mb-1">
                                        {item.tag}
                                    </span>
                                    <h3 className="text-sm sm:text-base font-bold text-white leading-tight group-hover:text-[#E3D5CA] transition-colors">
                                        {item.title}
                                    </h3>
                                </div>
                            </motion.button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Le problème */}
            <section className="py-16 md:py-20">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <div className="max-w-2xl">
                        <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E3D5CA]/80 mb-2">
                            LE PROBLÈME
                        </p>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight uppercase leading-[1.1] mb-6">
                            PUBLIER DE LA VIDÉO, SANS Y PASSER VOS SEMAINES
                        </h2>
                        <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
                            Vous savez qu&apos;il faut publier de la vidéo, mais vous n&apos;avez ni
                            le temps, ni le matériel, ni les idées. Je m&apos;occupe des trois :
                            vous donnez une demi-journée, vous repartez avec un mois de contenu.
                        </p>
                    </div>
                </div>
            </section>

            {/* Process — Une demi-journée, un mois de contenu */}
            <section className="py-16 md:py-20">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E3D5CA]/80 mb-2">
                        COMMENT ÇA SE PASSE
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight uppercase mb-10">
                        UNE DEMI-JOURNÉE, UN MOIS DE CONTENU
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
                </div>
            </section>

            {/* Offres — Ponctuel ou Régulier */}
            <section className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E3D5CA]/80 mb-2">
                        DEUX FAÇONS DE TRAVAILLER
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight uppercase mb-10">
                        PONCTUEL OU RÉGULIER
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {OFFERS.map((offer) => (
                            <div
                                key={offer.title}
                                className={`rounded-2xl p-7 md:p-9 bg-[#111111] border transition-colors ${
                                    offer.recommended
                                        ? 'border-[#E3D5CA]/35 shadow-[0_0_40px_rgba(227,213,202,0.06)]'
                                        : 'border-white/[0.07]'
                                }`}
                            >
                                <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-neutral-500 mb-3">
                                    {offer.eyebrow}
                                </p>

                                <div className="flex flex-wrap items-center gap-3 mb-2">
                                    <h3 className="text-xl md:text-2xl font-bold text-white">
                                        {offer.title}
                                    </h3>
                                    {offer.recommended && (
                                        <span className="px-2.5 py-0.5 rounded-full bg-[#E3D5CA] text-neutral-950 text-[10px] font-bold uppercase tracking-wider">
                                            Recommandé
                                        </span>
                                    )}
                                </div>

                                <p className="text-xs md:text-sm text-neutral-400 mb-6">
                                    {offer.subtitle}
                                </p>

                                <ul className="divide-y divide-white/[0.06]">
                                    {offer.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="py-3 text-sm text-neutral-300 flex items-center gap-2.5"
                                        >
                                            <span className="text-[#E3D5CA] text-xs">→</span>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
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
                                    Je tourne et je monte moi-même chaque vidéo : un seul
                                    interlocuteur, de l&apos;idée à la publication.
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
            <section id="tournage" className="scroll-mt-20 py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <div className="bg-[#111111] border border-white/[0.08] rounded-3xl p-7 sm:p-10 md:p-14">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                            {/* Left copy */}
                            <div className="lg:col-span-5">
                                <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E3D5CA]/80 mb-3">
                                    LANCER UN PROJET
                                </p>
                                <h2 className="text-3xl md:text-4xl font-bold tracking-tight uppercase leading-[1.08] mb-5">
                                    PLANIFIONS VOTRE PREMIER TOURNAGE
                                </h2>
                                <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
                                    Dites-moi où vous publiez et à quel rythme. Je reviens vers
                                    vous rapidement (sous 24 h ouvrées) avec des idées de sujets.
                                </p>

                                <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-neutral-400 mt-8">
                                    <span className="inline-flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#E3D5CA]" />
                                        Réponse rapide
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
                                        <label htmlFor="rs-website">Site web</label>
                                        <input
                                            id="rs-website"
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
                                                aria-label="Réseaux visés"
                                                value={formState.networks}
                                                onChange={(e) =>
                                                    setFormState({
                                                        ...formState,
                                                        networks: e.target.value,
                                                    })
                                                }
                                                className={`w-full appearance-none rounded-xl bg-[#191919] border border-white/[0.08] px-4 py-3 pr-10 text-sm focus:outline-none focus:border-[#E3D5CA]/60 transition-colors ${
                                                    formState.networks
                                                        ? 'text-white'
                                                        : 'text-neutral-500'
                                                }`}
                                            >
                                                <option value="">Réseaux visés</option>
                                                {SOCIAL_NETWORKS.map((network) => (
                                                    <option
                                                        key={network}
                                                        value={network}
                                                        className="bg-[#191919] text-white"
                                                    >
                                                        {network}
                                                    </option>
                                                ))}
                                            </select>
                                            <ChevronDown className="w-4 h-4 text-neutral-500 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                                        </div>

                                        <div className="relative">
                                            <select
                                                aria-label="Fréquence (ponctuel, mensuel)"
                                                value={formState.frequency}
                                                onChange={(e) =>
                                                    setFormState({
                                                        ...formState,
                                                        frequency: e.target.value,
                                                    })
                                                }
                                                className={`w-full appearance-none rounded-xl bg-[#191919] border border-white/[0.08] px-4 py-3 pr-10 text-sm focus:outline-none focus:border-[#E3D5CA]/60 transition-colors ${
                                                    formState.frequency
                                                        ? 'text-white'
                                                        : 'text-neutral-500'
                                                }`}
                                            >
                                                <option value="">
                                                    Fréquence (ponctuel, mensuel)
                                                </option>
                                                {FREQUENCIES.map((freq) => (
                                                    <option
                                                        key={freq}
                                                        value={freq}
                                                        className="bg-[#191919] text-white"
                                                    >
                                                        {freq}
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
                                                : 'Planifier un tournage'}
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
                                                rapidement avec des idées de sujets.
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

            {/* Vertical 9:16 Video Lightbox Modal */}
            <AnimatePresence>
                {activeVideoId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
                        onClick={() => setActiveVideoId(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.94, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.94, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="relative w-full max-w-[380px] aspect-[9/16] max-h-[88vh] bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/15"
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
                                title="Lecteur vidéo vertical YouTube"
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
