'use client';

import { Link } from '@/i18n/navigation';

interface AppCardProps {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  tag?: 'NEW' | 'SOON';
}

export function AppCard({ href, icon, title, description, tag }: AppCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/30 hover:bg-white/10 hover:shadow-[0_0_40px_-15px_rgba(249,115,22,0.15)]"
    >
      {tag && (
        <span
          className={`absolute right-4 top-4 rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
            tag === 'NEW' ? 'bg-emerald-500/30 text-emerald-400' : 'bg-slate-500/30 text-slate-400'
          }`}
        >
          {tag}
        </span>
      )}
      <div className="mb-4 flex size-12 items-center justify-center rounded-xl border border-white/10 bg-orange-500/10 text-orange-400 transition-colors group-hover:bg-orange-500/20">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="mt-1 text-sm text-slate-400">{description}</p>
    </Link>
  );
}
