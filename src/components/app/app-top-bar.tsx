'use client';

import { Star, LayoutGrid, ImageIcon, Video, Pencil, Grid3X3, HelpCircle, Settings, Library, User } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';

const modeIcons = [
  { id: 'apps', href: '/', icon: Grid3X3, label: '应用' },
  { id: 'canvas', href: '/canvas', icon: LayoutGrid, label: '画布' },
  { id: 'image', href: '/image', icon: ImageIcon, label: '图文' },
  { id: 'video', href: '/video', icon: Video, label: '视频' },
  { id: 'edit', href: '/edit', icon: Pencil, label: '编辑' },
] as const;

const pageTitles: Record<string, string> = {
  '/': 'Work Meteor 应用',
  '/canvas': '画布',
  '/image': '图文生成',
  '/video': '视频生成',
  '/edit': '编辑图片',
  '/projects': '项目库',
};

export function AppTopBar() {
  const pathname = usePathname();

  const getPageTitle = () => {
    if (pathname.startsWith('/canvas')) return '画布';
    if (pathname.startsWith('/image')) return '图文生成';
    if (pathname.startsWith('/video')) return '视频生成';
    if (pathname.startsWith('/edit')) return '编辑图片';
    if (pathname.startsWith('/projects')) return '项目库';
    return 'Work Meteor 应用';
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex h-14 items-center justify-between border-b border-white/10 bg-[#0d0d12]/95 px-4 backdrop-blur-xl">
      {/* Left: Logo + Mode icons */}
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="flex size-8 items-center justify-center rounded-lg bg-orange-500/20">
            <Star className="size-4 text-orange-400" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">Work Meteor</span>
        </Link>

        <div className="h-6 w-px bg-white/20" />

        <nav className="flex items-center gap-0.5">
          {modeIcons.map(({ id, href, icon: Icon, label }) => {
            const isActive =
              (href === '/' && pathname === '/') ||
              (href !== '/' && pathname.startsWith(href));
            return (
              <Link
                key={id}
                href={href}
                title={label}
                className={`flex size-9 items-center justify-center rounded-lg transition-colors ${
                  isActive ? 'bg-orange-500/20 text-orange-400' : 'text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="size-4" />
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Center: Page title */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <h1 className="text-sm font-medium text-slate-300">{getPageTitle()}</h1>
      </div>

      {/* Right: Credits, Support, Settings, Library */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
          <Star className="size-3.5 fill-orange-400 text-orange-400" />
          <span className="text-sm font-medium text-orange-400">1,000</span>
          <span className="text-xs text-slate-500">Credits</span>
        </div>

        <Link
          href="#"
          className="flex items-center gap-2 rounded-lg bg-blue-500/20 px-3 py-1.5 text-sm font-medium text-blue-400 transition-colors hover:bg-blue-500/30"
        >
          <HelpCircle className="size-4" />
          Support
        </Link>

        <button
          className="flex size-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          title="设置"
        >
          <Settings className="size-4" />
        </button>

        <Link
          href="/projects"
          className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Library className="size-4" />
          My Library
        </Link>

        <div className="h-6 w-px bg-white/20" />

        <Link
          href="/login"
          className="flex size-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          title="登录"
        >
          <User className="size-4" />
        </Link>
      </div>
    </header>
  );
}
