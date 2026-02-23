'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Menu,
  Home,
  FolderOpen,
  FilePlus,
  Trash2,
  ImagePlus,
  Undo2,
  Redo2,
  Copy,
  Maximize,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { updateProjectName } from '@/actions/projects';

interface MenuItem {
  type: 'item' | 'divider';
  label?: string;
  icon?: React.ReactNode;
  shortcut?: string;
  danger?: boolean;
  href?: string;
}

const menuItems: MenuItem[] = [
  { type: 'item', label: '主页', icon: <Home className="w-4 h-4" />, href: '/' },
  { type: 'item', label: '项目库', icon: <FolderOpen className="w-4 h-4" />, href: '/projects' },
  { type: 'divider' },
  { type: 'item', label: '新建项目', icon: <FilePlus className="w-4 h-4" /> },
  { type: 'item', label: '删除当前项目', icon: <Trash2 className="w-4 h-4" />, danger: true },
  { type: 'divider' },
  { type: 'item', label: '导入图片', icon: <ImagePlus className="w-4 h-4" /> },
  { type: 'divider' },
  { type: 'item', label: '撤销', icon: <Undo2 className="w-4 h-4" />, shortcut: 'Ctrl + Z' },
  { type: 'item', label: '重做', icon: <Redo2 className="w-4 h-4" />, shortcut: 'Ctrl + Shift + Z' },
  { type: 'item', label: '复制对象', icon: <Copy className="w-4 h-4" />, shortcut: 'Ctrl + D' },
  { type: 'divider' },
  { type: 'item', label: '显示画布所有图片', icon: <Maximize className="w-4 h-4" />, shortcut: 'Shift + 1' },
  { type: 'item', label: '放大', icon: <ZoomIn className="w-4 h-4" />, shortcut: 'Ctrl + +' },
  { type: 'item', label: '缩小', icon: <ZoomOut className="w-4 h-4" />, shortcut: 'Ctrl + -' },
];

interface CanvasHeaderProps {
  /** When true, uses relative positioning for inline use in TopBar */
  inline?: boolean;
}

export function CanvasHeader({ inline }: CanvasHeaderProps) {
  const searchParams = useSearchParams();
  const projectId = searchParams.get('projectId');

  const [menuOpen, setMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [projectName, setProjectName] = useState('未命名项目');

  const handleSave = async () => {
    setIsEditing(false);
    const trimmed = projectName.trim();
    const finalName = trimmed || '未命名项目';
    if (!trimmed) setProjectName(finalName);

    if (projectId) {
      try {
        await updateProjectName(projectId, finalName);
      } catch {
        // Optimistic UI — local state already updated
      }
    }
  };

  return (
    <div className={inline ? 'relative' : 'absolute top-4 left-4 z-50'}>
      <div className="inline-flex items-center bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl p-1 w-fit">
        {/* Menu toggle */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="flex items-center justify-center w-8 h-8 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Divider */}
        <div className="w-px h-5 bg-white/10 mx-1" />

        {/* Editable title */}
        {isEditing ? (
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            className="bg-[#1e293b] text-white text-sm px-2 py-1 rounded outline-none ring-1 ring-orange-500 w-[150px] transition-all"
            autoFocus
          />
        ) : (
          <span
            onClick={() => setIsEditing(true)}
            className="text-sm font-medium text-slate-300 hover:text-white cursor-pointer px-2 py-1 transition-colors whitespace-nowrap overflow-hidden text-ellipsis max-w-[200px]"
          >
            {projectName}
          </span>
        )}
      </div>

      {/* Dropdown with overlay (overlay catches clicks, prevents React Flow from swallowing them) */}
      {menuOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} aria-hidden="true" />
          <div className="absolute top-full left-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a]/95 py-1.5 shadow-2xl backdrop-blur-2xl">
          {menuItems.map((item, i) => {
            if (item.type === 'divider') {
              return <div key={i} className="h-px bg-white/10 my-1" />;
            }

            const content = (
              <div className="flex items-center gap-2.5 flex-1 min-w-0">
                <span className="text-slate-500 shrink-0">{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </div>
            );

            const className = `
              w-full flex items-center justify-between px-3 py-1.5 text-[13px] transition-colors
              ${item.danger
                ? 'text-slate-300 hover:bg-red-500/10 hover:text-red-400'
                : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }
            `;

            if (item.href) {
              return (
                <Link key={i} href={item.href} className={className} onClick={() => setMenuOpen(false)}>
                  {content}
                </Link>
              );
            }

            return (
              <button key={i} className={className} onClick={() => setMenuOpen(false)}>
                {content}
                {item.shortcut && (
                  <span className="text-[11px] text-slate-600 shrink-0 ml-2">{item.shortcut}</span>
                )}
              </button>
            );
          })}
          </div>
        </>
      )}
    </div>
  );
}
