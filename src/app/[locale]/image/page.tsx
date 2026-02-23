'use client';

import { useState } from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { AppLayout } from '@/components/app/app-layout';

export default function ImagePage() {
  const [prompt, setPrompt] = useState('');

  return (
    <AppLayout>
      <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-3xl flex-col items-center justify-center px-6 py-12">
        <h2 className="text-3xl font-bold tracking-tight text-white">生成图片</h2>
        <p className="mt-2 text-slate-400">输入提示词，然后生成</p>

        <div className="mt-10 w-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex-1 space-y-2">
              <label className="text-sm font-medium text-slate-400">提示词</label>
              <div className="relative">
                <FileText className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="描述你想要的图像..."
                  className="w-full rounded-xl border border-white/10 bg-black/30 py-3 pl-11 pr-4 text-white placeholder:text-slate-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/50"
                />
              </div>
            </div>
            <button className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-600 disabled:opacity-50">
              <span>生成</span>
              <ArrowRight className="size-4" />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-slate-400">
              <input type="checkbox" className="rounded border-white/20" />
              正方形
            </label>
            <button className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-400 hover:bg-white/5">
              1K
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">数量</span>
              <input
                type="number"
                min={1}
                max={4}
                defaultValue={1}
                className="w-14 rounded border border-white/10 bg-black/30 px-2 py-1 text-center text-sm text-white"
              />
            </div>
          </div>
        </div>

        {/* Bottom: Model selector (ArtCraft style) */}
        <div className="mt-auto flex w-full items-center justify-between pt-8">
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2">
            <span className="text-xs text-slate-500">Model</span>
            <span className="text-sm font-medium text-slate-300">Flux Pro</span>
            <span className="text-xs text-slate-500">via Work Meteor</span>
          </div>
          <a href="#" className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300">
            <span>Help</span>
            <span>?</span>
          </a>
        </div>
      </div>
    </AppLayout>
  );
}
