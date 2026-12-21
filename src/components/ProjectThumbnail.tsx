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
        if (imgSrc.includes('oar2.jpg')) {
            setImgSrc(imgSrc.replace('oar2.jpg', 'maxresdefault.jpg'));
        } else if (imgSrc.includes('maxresdefault.jpg')) {
            setImgSrc(imgSrc.replace('maxresdefault.jpg', 'hqdefault.jpg'));
        }
    };

    // Pillarboxed 16:9 YouTube thumbnails (maxresdefault/hqdefault) lose sharpness if
    // downscaled before object-cover crops them into a 9:16 vertical container.
    const isPillarboxedYoutube =
        (imgSrc.includes('img.youtube.com') || imgSrc.includes('i.ytimg.com')) &&
        !imgSrc.includes('oar2.jpg');

    return (
        <Image
            src={imgSrc}
            alt={alt}
            fill
            sizes={sizes}
            quality={85}
            unoptimized={isPillarboxedYoutube}
            priority={priority}
            onError={handleError}
            className={className}
        />
    );
}
