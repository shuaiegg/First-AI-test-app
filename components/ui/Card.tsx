import React from 'react';
import { cn } from '@/lib/utils';

// Utility for tailwind classes (usually in lib/utils.ts, putting here for brevity)
function classNames(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
}

export const Card: React.FC<CardProps> = ({ className, title, description, children, ...props }) => {
  return (
    <div className={classNames("bg-spotify-light border border-white/5 rounded-xl overflow-hidden shadow-sm", className)} {...props}>
      {(title || description) && (
        <div className="px-6 py-4 border-b border-white/5">
          {title && <h3 className="font-semibold text-white text-lg">{title}</h3>}
          {description && <p className="text-sm text-spotify-gray mt-1">{description}</p>}
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};