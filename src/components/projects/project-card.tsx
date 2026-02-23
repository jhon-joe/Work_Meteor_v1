'use client';

import { Sparkles } from 'lucide-react';
import { useRouter } from '@/i18n/navigation';
import { Link } from '@/i18n/navigation';
import { updateProjectName, deleteProject } from '@/actions/projects';

interface Project {
  id: string;
  name: string;
  created_at: string;
}

export function ProjectCard({ project }: { project: Project }) {
  const router = useRouter();

  const handleRename = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newName = window.prompt('请输入新的项目名称:', project.name);
    if (newName && newName.trim() && newName !== project.name) {
      await updateProjectName(project.id, newName.trim());
      router.refresh();
    }
  };

  const handleMerge = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    window.alert('合并项目功能即将上线！');
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm(`确定要删除项目「${project.name}」吗？此操作不可撤销。`)) {
      await deleteProject(project.id);
      router.refresh();
    }
  };

  return (
    <Link href={`/canvas?projectId=${project.id}`} className="group relative block">
      {/* Card content — z-10 so it covers the retracted drawer */}
      <div className="relative z-10 rounded-2xl border border-white/10 bg-[#1e293b] p-6 backdrop-blur-xl transition-all duration-300 group-hover:-translate-y-1 group-hover:border-orange-500/50 group-hover:shadow-[0_0_30px_-10px_rgba(249,115,22,0.3)]">
        <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

        <div className="mb-4 flex size-10 items-center justify-center rounded-lg border border-white/10 bg-orange-500/10">
          <Sparkles className="size-5 text-orange-400" />
        </div>

        <h3 className="truncate text-base font-bold text-slate-100 group-hover:text-white">
          {project.name}
        </h3>

        <p className="mt-2 text-xs text-slate-500">
          {new Date(project.created_at).toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>

      {/* 3D Drop-down Drawer */}
      <div className="absolute left-2 right-2 bottom-0 -z-10 flex items-center justify-between p-1.5 rounded-xl bg-gradient-to-b from-blue-400/80 to-blue-600/90 border border-blue-300/40 backdrop-blur-xl shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),inset_0_-2px_4px_rgba(0,0,0,0.3),0_10px_20px_-5px_rgba(0,0,0,0.6)] transition-all duration-[400ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] opacity-0 translate-y-0 scale-95 origin-top group-hover:opacity-100 group-hover:translate-y-[calc(100%+8px)] group-hover:scale-100">
        <button
          onClick={handleRename}
          className="flex-1 rounded-lg px-2 py-1.5 text-xs font-bold text-white transition-all duration-200 hover:bg-black/15 hover:shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] active:scale-90"
        >
          重命名
        </button>
        <div className="mx-1 h-4 w-px bg-black/20 shadow-[1px_0_0_rgba(255,255,255,0.3)]" />
        <button
          onClick={handleMerge}
          className="flex-1 rounded-lg px-2 py-1.5 text-xs font-bold text-white transition-all duration-200 hover:bg-black/15 hover:shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] active:scale-90"
        >
          合并
        </button>
        <div className="mx-1 h-4 w-px bg-black/20 shadow-[1px_0_0_rgba(255,255,255,0.3)]" />
        <button
          onClick={handleDelete}
          className="flex-1 rounded-lg px-2 py-1.5 text-xs font-bold text-[#ffccd5] transition-all duration-200 hover:bg-black/15 hover:text-[#ff4d6d] hover:shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] active:scale-90"
        >
          删除
        </button>
      </div>
    </Link>
  );
}
