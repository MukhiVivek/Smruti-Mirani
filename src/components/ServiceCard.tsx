import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  duration: string;
  linkText?: string;
  buttonText?: string;
  isFeatured?: boolean;
  isCompact?: boolean;
  href?: string;
  image?: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ 
  icon, 
  title, 
  description, 
  duration, 
  linkText, 
  buttonText,
  isFeatured = false,
  isCompact = false,
  href = "#",
  image
}) => {
  const CardContent = () => (
    <div className="flex flex-col md:flex-row gap-6">
      <div className="flex-grow space-y-4">
        <div className={`w-14 h-14 flex-shrink-0 flex items-center justify-center rounded-full ${
          isFeatured ? 'bg-white/10' : 'bg-brand-light/10'
        }`}>
          {icon}
        </div>
        
        <div className="space-y-3">
          <h3 className={`text-2xl lg:text-3xl font-bold ${isFeatured ? 'text-white' : 'text-brand-darker'}`}>
            {title}
          </h3>
          
          <p className={`${isFeatured ? 'text-white' : 'text-brand-dark'} leading-relaxed text-xl`}>
            {description}
          </p>
          
          {duration && (
            <p className={`text-xl ${isFeatured ? 'text-white' : 'text-brand-medium'}`}>
              {duration}
            </p>
          )}
        </div>
        
        {linkText && (
          <div 
            className={`inline-flex items-center gap-1 font-medium ${
              isFeatured ? 'text-white hover:text-brand-light' : 'text-brand-dark hover:text-brand-darker'
            } group text-xl`}
          >
            {linkText}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </div>
        )}
        
        {buttonText && (
          <div 
            className={`inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all text-xl ${
              isFeatured 
                ? 'bg-coral-500 text-white hover:bg-coral-600' 
                : 'bg-brand-darker text-white hover:bg-brand-dark'
            } w-full sm:w-auto`}
          >
            {buttonText}
          </div>
        )}
      </div>

      {!isCompact && image && (
        <div className="hidden md:block w-64 h-64 flex-shrink-0 relative">
          <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-[0_0_0_4px_white,0_4px_20px_rgba(0,0,0,0.1)]">
            <img 
              src={image}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -inset-1 rounded-[2.5rem] bg-brand-light/10 -z-10"></div>
        </div>
      )}
    </div>
  );

  // If the href starts with '/', use Link component for internal routing
  if (href.startsWith('/')) {
    return (
      <Link
        to={href}
        className={`block rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-110 ${
          isFeatured ? 'bg-gradient-to-br from-brand-darker to-brand-dark text-white hover:from-brand-dark hover:to-brand-darker' : 'bg-white border border-gray-100 hover:bg-brand-light/5'
        } ${isCompact ? 'p-6' : 'p-8'}`}
      >
        <CardContent />
      </Link>
    );
  }

  // For external or anchor links, use regular anchor tag
  return (
    <a 
      href={href}
      target={href.startsWith('http') ? "_blank" : undefined}
      rel={href.startsWith('http') ? "noopener noreferrer" : undefined}
      className={`block rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-110 ${
        isFeatured ? 'bg-gradient-to-br from-brand-darker to-brand-dark text-white hover:from-brand-dark hover:to-brand-darker' : 'bg-white border border-gray-100 hover:bg-brand-light/5'
      } ${isCompact ? 'p-6' : 'p-8'}`}
    >
      <CardContent />
    </a>
  );
};

export default ServiceCard;