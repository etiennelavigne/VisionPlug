'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProjectThumbnailProps {
    src: string;
    alt: string;
    className?: string;
    sizes?: string;
    priority?: boolean;
}

export default function ProjectThumbnail({
    src,
    alt,
    className = 'object-cover',
    sizes = '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',
    priority = false,
}: ProjectThumbnailProps) {
    const [imgSrc, setImgSrc] = useState(src);

    const handleError = () => {
        if (imgSrc.includes('img.youtube.com') && imgSrc.includes('maxresdefault.jpg')) {
            setImgSrc(imgSrc.replace('maxresdefault.jpg', 'hqdefault.jpg'));
        }
    };

    return (
        <Image
            src={imgSrc}
            alt={alt}
            fill
            sizes={sizes}
            quality={80}
            priority={priority}
            onError={handleError}
            className={className}
        />
    );
}
