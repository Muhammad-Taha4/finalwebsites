import React from 'react';
import { LucideIcon } from 'lucide-react';

interface BadgeProps {
  children: React.ReactNode;
  icon?: LucideIcon;
  color?: 'green' | 'blue' | 'orange' | 'purple';
  className?: string;
}

export default function Badge({ children, icon: Icon, color = 'green', className = '' }: BadgeProps) {
  const colors = {
    green: 'bg-green-500/20 text-green-400 border-green-500/30',
    blue: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    orange: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    purple: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  };

  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${colors[color]} ${className}`}
    >
      {Icon && <Icon size={20} />}
      <span className="font-semibold">{children}</span>
    </div>
  );
}
