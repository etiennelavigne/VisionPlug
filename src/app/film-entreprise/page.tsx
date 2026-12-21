import type { Metadata } from 'next';
import FilmEntrepriseLanding from '@/components/FilmEntrepriseLanding';

export const metadata: Metadata = {
    title: "Film d'entreprise & Vidéo Corporate — Vision Plug",
    description:
        "Film d'entreprise, présentation métier, vidéo de recrutement. Tournage et montage clés en main partout en France, de l'idée à la diffusion.",
    robots: {
        index: false,
        follow: false,
    },
};

export default function FilmEntreprisePage() {
    return <FilmEntrepriseLanding />;
}
