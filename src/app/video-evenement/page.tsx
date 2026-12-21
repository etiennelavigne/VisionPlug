import type { Metadata } from 'next';
import VideoEvenementLanding from '@/components/VideoEvenementLanding';

export const metadata: Metadata = {
    title: 'Aftermovie & Vidéo Événementielle — Vision Plug',
    description:
        "Séminaires, soirées d'entreprise, lancements, événements sportifs. Un aftermovie qui donne envie d'y être, tourné partout en France et livré rapidement.",
    robots: {
        index: false,
        follow: false,
    },
};

export default function VideoEvenementPage() {
    return <VideoEvenementLanding />;
}
