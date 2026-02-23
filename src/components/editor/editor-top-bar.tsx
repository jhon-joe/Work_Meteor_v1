'use client';

import { Star, LayoutGrid, ImageIcon, Video, Pencil, Grid3X3, HelpCircle, Settings, Library } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { CanvasHeader } from '@/components/canvas/canvas-header';

const modeIcons = [
  { id: 'apps', href: '/', icon: Grid3X3 },
  { id: 'canvas', href: '/canvas', icon: LayoutGrid },
  { id: 'image', href: '/image', icon: ImageIcon },
  { id: 'video', href: '/video', icon: Video },
  { id: 'edit', href: '/edit', icon: Pencil },
] as const;

export function EditorTopBar() {
  const pathname = usePathname();

  return (
    <div className="flex h-14 shrink-0 items-center justify-between border-b border-ui-panel bg-[#0d0d12]/95 px-4 backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="flex size-8 items-center justify-center rounded-lg bg-orange-500/20">
            <Star className="size-4 text-orange-400" />
          </div>
          <span className="font-bold tracking-tight text-slate-100">Work Meteor</span>
        </Link>
        <div className="h-6 w-px bg-white/20" />
        <nav className="flex items-center gap-0.5">
          {modeIcons.map(({ id, href, icon: Icon }) => {
            const isActive = (href === '/' && pathname === '/') || (href !== '/' && pathname.startsWith(href));
            return (
              <Link
                key={id}
                href={href}
                className={`flex size-9 items-center justify-center rounded-lg transition-colors ${
                  isActive ? 'bg-orange-500/20 text-orange-400' : 'text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="size-4" />
              </Link>
            );
          })}
        </nav>
        <div className="h-6 w-px bg-white/20" />
        <CanvasHeader inline />
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
          <Star className="size-3.5 fill-orange-400 text-orange-400" />
          <span className="text-sm font-medium text-orange-400">1,000</span>
          <span className="text-xs text-slate-500">Credits</span>
        </div>
        <Link href="#" className="flex items-center gap-2 rounded-lg bg-blue-500/20 px-3 py-1.5 text-sm font-medium text-blue-400 hover:bg-blue-500/30">
          <HelpCircle className="size-4" />
          Support
        </Link>
        <button className="flex size-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white" title="设置">
          <Settings className="size-4" />
        </button>
        <Link href="/projects" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white">
          <Library className="size-4" />
          My Library
        </Link>
      </div>
    </div>
  );
}
