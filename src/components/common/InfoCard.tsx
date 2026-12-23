import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface InfoCardProps {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  className?: string;
}

export function InfoCard({ icon: Icon, title, children, className = '' }: InfoCardProps) {
  return (
    <div
      className={`group flex flex-col rounded-none border border-gold/18 bg-obsidian-card p-7 transition-all duration-300 hover:border-gold/50 ${className}`}
    >
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-none border border-gold/30 bg-obsidian text-gold transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
      </div>
      <h3 className="font-display text-2xl font-semibold tracking-tight text-ivory">{title}</h3>
      <div className="mt-3 flex-1 text-sm font-light leading-relaxed text-stone-muted">
        {children}
      </div>
    </div>
  );
}
