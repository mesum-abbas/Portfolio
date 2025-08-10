import { motion } from 'framer-motion';
import { User } from 'lucide-react';

interface ProfileImageProps {
  imageSrc?: string;
  altText?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const ProfileImage = ({ 
  imageSrc, 
  altText = "Profile Picture", 
  size = 'xl',
  className = "" 
}: ProfileImageProps) => {
  const sizeClasses = {
    sm: 'w-24 h-24',
    md: 'w-32 h-32',
    lg: 'w-64 h-64',
    xl: 'w-80 h-80 lg:w-96 lg:h-96'
  };

  const iconSizes = {
    sm: 48,
    md: 64,
    lg: 96,
    xl: 120
  };

  return (
    <motion.div
      animate={{ 
        y: [0, -10, 0]
      }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className={`relative ${className}`}
    >
      {/* Main circular container with gradient border */}
      <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-primary-500 via-secondary-500 to-accent-500 p-2 animate-gradient-xy`}>
        <div className="w-full h-full rounded-full bg-white dark:bg-dark-900 flex items-center justify-center glass-effect overflow-hidden">
          {imageSrc ? (
            // Display actual profile image
            <img 
              src={imageSrc} 
              alt={altText}
              className="w-full h-full object-cover rounded-full"
              onError={(e) => {
                // Fallback to placeholder if image fails to load
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.nextElementSibling?.classList.remove('hidden');
              }}
            />
          ) : null}
          
          {/* Fallback placeholder - always rendered but conditionally shown */}
          <div 
            className={`w-full h-full rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-dark-800 dark:to-dark-700 flex items-center justify-center ${
              imageSrc ? 'hidden' : ''
            }`}
          >
                         <div>
               <User size={iconSizes[size]} className="text-primary-600 dark:text-primary-400 text-glow" />
             </div>
          </div>
        </div>
      </div>
      
      {/* Enhanced Floating Elements */}
      <motion.div
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1],
          y: [0, -10, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full flex items-center justify-center glass-effect neon-glow"
      >
        <User size={24} className="text-white animate-pulse-slow" />
      </motion.div>
      
      <motion.div
        animate={{ 
          rotate: -360,
          scale: [1, 1.1, 1],
          y: [0, 10, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-secondary-400 to-accent-400 rounded-full flex items-center justify-center glass-effect neon-glow"
      >
        <User size={20} className="text-white animate-pulse-slow" />
      </motion.div>
      
      {/* Additional floating particles */}
      <motion.div
        animate={{ 
          x: [0, 20, 0],
          y: [0, -20, 0],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 -left-8 w-4 h-4 bg-accent-400 rounded-full blur-sm"
      />
      <motion.div
        animate={{ 
          x: [0, -20, 0],
          y: [0, 20, 0],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/2 -right-8 w-3 h-3 bg-primary-400 rounded-full blur-sm"
      />
    </motion.div>
  );
};

export default ProfileImage;
