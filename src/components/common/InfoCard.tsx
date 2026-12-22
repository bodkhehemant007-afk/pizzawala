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
      className={`flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-neutral-300 ${className}`}
    >
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-cream text-brand-crimson">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-neutral-900">{title}</h3>
      <div className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">{children}</div>
    </div>
  );
}
