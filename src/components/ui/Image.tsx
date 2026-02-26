import React, { ImgHTMLAttributes } from 'react';

interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
    className?: string;
}

export const Image: React.FC<ImageProps> = ({ src, alt, className = 'w-full h-auto object-cover', ...props }) => {
    return (
        <img
            src={src}
            alt={alt}
            loading="lazy"
            className={`opacity-0 transition-opacity duration-500 ${className}`}
            onLoad={(e) => e.currentTarget.classList.add('opacity-100')}
            onError={(e) => {
                e.currentTarget.src = 'https://via.placeholder.com/800x600/1e40af/ffffff?text=Cure+Bridge';
            }}
            {...props}
        />
    );
};
