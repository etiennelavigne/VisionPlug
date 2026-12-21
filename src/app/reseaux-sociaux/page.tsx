import type { Metadata } from 'next';
import ReseauxSociauxLanding from '@/components/ReseauxSociauxLanding';

export const metadata: Metadata = {
    title: 'Vidéos Réseaux Sociaux (Reels, Shorts, LinkedIn) — Vision Plug',
    description:
        'Des vidéos courtes verticales 9:16 qui font parler de votre entreprise chaque mois. Une demi-journée de tournage, 5 à 8 vidéos prêtes à publier.',
    robots: {
        index: false,
        follow: false,
    },
};

export default function ReseauxSociauxPage() {
    return <ReseauxSociauxLanding />;
}
