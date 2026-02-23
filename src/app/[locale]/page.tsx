import { getTranslations } from "next-intl/server";
import { LayoutGrid, ImageIcon, Video, Pencil, FolderOpen, Scissors } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { AppLayout } from "@/components/app/app-layout";
import { AppCard } from "@/components/app/app-card";
import { getRecentProjects } from "@/actions/projects";
import { HeroButtons } from "@/components/home/HeroButtons";

export default async function Home() {
  const t = await getTranslations();
  const projects = await getRecentProjects();

  return (
    <AppLayout>
      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Title */}
        <h2 className="mb-10 text-3xl font-bold tracking-tight text-white">
          {t("hero.headlineHighlight") || "探索 Work Meteor 应用"}
        </h2>

        {/* Generate section */}
        <section className="mb-12">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">生成</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AppCard
              href="/canvas"
              icon={<LayoutGrid className="size-6" />}
              title="节点画布"
              description="无限画布，连接 AI 节点，构建创意工作流"
              tag="NEW"
            />
            <AppCard
              href="/image"
              icon={<ImageIcon className="size-6" />}
              title="图文生成"
              description="输入提示词，一键生成 AI 图像"
            />
            <AppCard
              href="/video"
              icon={<Video className="size-6" />}
              title="视频生成"
              description="从图片生成 AI 视频，即将上线"
              tag="SOON"
            />
          </div>
        </section>

        {/* Edit section */}
        <section className="mb-12">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">编辑</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AppCard
              href="/edit"
              icon={<Pencil className="size-6" />}
              title="编辑图片"
              description="上传图片，使用 inpainting 进行精准编辑"
              tag="SOON"
            />
            <AppCard
              href="/projects"
              icon={<FolderOpen className="size-6" />}
              title="项目库"
              description="管理你的所有画布项目和创作"
            />
            <AppCard
              href="#"
              icon={<Scissors className="size-6" />}
              title="背景移除"
              description="智能移除图片背景"
              tag="SOON"
            />
          </div>
        </section>

        {/* Quick create + Recent */}
        <section className="flex flex-col items-center gap-8 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
          <div>
            <h3 className="text-center text-lg font-bold text-white">立即开始创作</h3>
            <p className="mt-2 text-center text-sm text-slate-400">{t("hero.subheadline")}</p>
          </div>
          <HeroButtons />
          {projects.length > 0 && (
            <div className="w-full pt-6 border-t border-white/10">
              <p className="mb-4 text-center text-xs font-medium uppercase tracking-wider text-slate-500">
                最近项目
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {projects.slice(0, 4).map((p) => (
                  <Link
                    key={p.id}
                    href={`/canvas?projectId=${p.id}`}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm transition-colors hover:border-orange-500/30 hover:bg-white/10"
                  >
                    <span className="truncate font-medium text-slate-200">{p.name}</span>
                    <span className="shrink-0 text-xs text-slate-500">
                      {new Date(p.created_at).toLocaleDateString("zh-CN", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        <div className="h-20" />
      </div>
    </AppLayout>
  );
}
