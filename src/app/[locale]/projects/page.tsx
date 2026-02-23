import { createClient } from '@/lib/supabase/server';
import { FolderOpen } from 'lucide-react';
import { CreateProjectButton } from '@/components/projects/CreateProjectButton';
import { ProjectCard } from '@/components/projects/project-card';
import { AppLayout } from '@/components/app/app-layout';

export default async function ProjectsPage() {
  const supabase = await createClient();

  const { data: projects } = await supabase
    .from('projects')
    .select('id, name, created_at')
    .order('created_at', { ascending: false });

  const list = projects ?? [];

  return (
    <AppLayout>
      <div className="mx-auto max-w-7xl px-6 py-10 md:px-12">
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-white">我的项目库</h1>
          <CreateProjectButton />
        </div>

        {/* Content */}
        {list.length === 0 ? (
          /* Empty state */
          <div className="mt-40 flex flex-col items-center text-center">
            <div className="flex size-20 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
              <FolderOpen className="size-9 text-slate-500" />
            </div>
            <h2 className="mt-6 text-xl font-semibold text-slate-300">暂无项目</h2>
            <p className="mt-2 max-w-sm text-sm text-slate-500">
              点击下方按钮创建你的第一个 AI 画布项目，开始探索无限创意。
            </p>
            <div className="mt-8">
              <CreateProjectButton label="创建第一个项目" size="lg" />
            </div>
          </div>
        ) : (
          /* Project grid */
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {list.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
