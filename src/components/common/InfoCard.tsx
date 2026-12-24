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
      className={`group flex flex-col rounded-2xl border border-white/10 bg-obsidian-card p-7 transition-all duration-300 hover:border-ember/45 ${className}`}
    >
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-gold/25 bg-obsidian text-gold transition-colors group-hover:border-ember group-hover:bg-ember group-hover:text-white">
        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
      </div>
      <h3 className="font-display text-2xl font-bold tracking-tight text-ivory">{title}</h3>
      <div className="mt-3 flex-1 text-sm font-normal leading-relaxed text-stone-muted">
        {children}
      </div>
    </div>
  );
}
