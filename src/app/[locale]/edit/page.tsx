'use client';

import { Pencil, ImageIcon, Library } from 'lucide-react';
import { AppLayout } from '@/components/app/app-layout';

export default function EditPage() {
  return (
    <AppLayout>
      <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-2xl flex-col items-center justify-center px-6 py-12">
        <div className="w-full rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-orange-950/20 p-12 text-center backdrop-blur-sm">
          <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-orange-500/20">
            <Pencil className="size-8 text-orange-400" />
          </div>
          <h2 className="text-2xl font-bold text-white">编辑图片</h2>
          <p className="mt-2 text-slate-400">点击上传或拖拽图片到这里进行编辑</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button className="flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-600">
              <ImageIcon className="size-4" />
              选择图片
            </button>
            <button className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">
              <Library className="size-4" />
              从库中选择
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
