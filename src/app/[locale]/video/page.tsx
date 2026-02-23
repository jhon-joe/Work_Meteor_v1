'use client';

import { AppLayout } from '@/components/app/app-layout';

export default function VideoPage() {
  return (
    <AppLayout>
      <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-3xl flex-col items-center justify-center px-6 py-12">
        <h2 className="text-3xl font-bold tracking-tight text-white">视频生成</h2>
        <p className="mt-2 text-slate-400">选择图片，添加提示词，然后生成</p>
        <div className="mt-10 rounded-2xl border border-dashed border-white/20 bg-white/5 p-12 text-center">
          <p className="text-slate-500">即将上线，敬请期待</p>
        </div>
      </div>
    </AppLayout>
  );
}
