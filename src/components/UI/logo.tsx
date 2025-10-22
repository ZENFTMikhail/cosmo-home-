import { Building2 } from "lucide-react";

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export function Logo({ size = 'md', onClick }: LogoProps) {
  const sizes = {
    sm: {
      icon: 'w-5 h-5',
      container: 'gap-2',
      primary: 'text-base',
      secondary: 'text-xs',
    },
    md: {
      icon: 'w-6 h-6',
      container: 'gap-2',
      primary: 'text-lg',
      secondary: 'text-sm',
    },
    lg: {
      icon: 'w-10 h-10',
      container: 'gap-3',
      primary: 'text-2xl',
      secondary: 'text-base',
    },
  };

  const sizeClasses = sizes[size];

  return (
    <button 
      onClick={onClick}
      className={`flex items-center ${sizeClasses.container} transition-opacity hover:opacity-80`}
    >
      <Building2 className={`${sizeClasses.icon} text-blue-600 flex-shrink-0`} />
      <div className="flex flex-col items-start leading-none">
        <span className={`${sizeClasses.primary} font-bold tracking-tight text-foreground`}>
          CosmoTech
        </span>
        <span className={`${sizeClasses.secondary} font-light text-muted-foreground`}>
          by CosmoHome
        </span>
      </div>
    </button>
  );
}
