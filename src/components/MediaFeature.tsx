import React from 'react';

interface MediaFeatureProps {
  name: string;
  logo: string;
  link?: string;
  size?: 'normal' | 'large' | 'larger';
}

const MediaFeature: React.FC<MediaFeatureProps> = ({ name, logo, link, size = 'normal' }) => {
  const sizeClasses = {
    normal: 'h-12',
    large: 'h-[5.72rem]',  // Increased by 10%
    larger: 'h-[10.8rem]'  // Increased by 20%
  };

  return (
    <a 
      href={link || "#"} 
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center transition-all duration-300 opacity-70 hover:opacity-100 hover:scale-110"
      aria-label={`Featured in ${name}`}
    >
      <img 
        src={logo} 
        alt={name} 
        className={`object-contain ${sizeClasses[size]}`} 
      />
    </a>
  );
};

export default MediaFeature;