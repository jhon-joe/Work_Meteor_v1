'use client';

import React, { memo, useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Sparkles, MoreHorizontal, Zap, Layers, Loader2 } from 'lucide-react';

const GenNode = ({ data, selected }: { data: any, selected: boolean }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [outputImage, setOutputImage] = useState<string | null>(null);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setOutputImage('https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=500&q=80');
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className={`
      relative group
      min-w-[420px]
      rounded-xl
      backdrop-blur-2xl 
      /* 核心修改：背景改亮一点的深蓝灰，不再是死黑 */
      bg-[#1e293b]/80 
      /* 核心修改：边框默认就带一点亮光，不再是看不见的白线 */
      border-[1px]
      transition-all duration-300
      ${selected 
        ? 'border-orange-500 shadow-[0_0_50px_-10px_rgba(249,115,22,0.6)] scale-[1.02] z-50' 
        : 'border-white/20 shadow-2xl shadow-black/80 hover:border-orange-500/50 hover:shadow-[0_0_30px_-10px_rgba(249,115,22,0.3)]'
      }
    `}>
      {/* 顶部装饰条 - 增加科技感 */}
      <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

      {/* 顶部连接点 - 变大，变亮 */}
      <Handle 
        type="target" 
        position={Position.Top} 
        className="!w-4 !h-4 !bg-[#0f172a] !border-2 !border-orange-500 !top-[-8px] transition-all hover:!bg-orange-500 hover:!scale-125" 
      />

      {/* 标题栏 - 增加明显的渐变底色 */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-gradient-to-r from-orange-500/10 to-transparent rounded-t-xl">
        <div className="flex items-center gap-3">
          <div className="p-1.5 rounded-md bg-orange-500/20 border border-orange-500/30">
            <Sparkles className="w-4 h-4 text-orange-400" />
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-orange-100/90 shadow-black drop-shadow-md">
            AI Generator
          </span>
        </div>
        <MoreHorizontal className="w-5 h-5 text-slate-400 cursor-pointer hover:text-white transition-colors" />
      </div>

      {/* 内容区域 */}
      <div className="p-5 space-y-5">
        
        {/* 输入框区域 */}
        <div className="space-y-2 relative">
          <div className="absolute -left-[1px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-transparent via-orange-500/50 to-transparent opacity-50" />
          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider pl-2">Prompt Input</label>
          <textarea 
            className="w-full h-28 bg-[#0f172a] border border-white/10 rounded-lg p-4 text-sm text-slate-200 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 resize-none font-sans placeholder:text-slate-600 shadow-inner"
            placeholder="Describe your imagination here..."
            defaultValue={data.prompt}
          />
        </div>

        {/* 控制栏 */}
        <div className="grid grid-cols-[1fr_auto] gap-3">
          {/* 生成按钮 - 更加醒目的橙色渐变 */}
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`h-10 bg-gradient-to-r from-orange-600 to-orange-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-900/40 rounded-lg ${
              isGenerating
                ? 'animate-pulse cursor-not-allowed opacity-80'
                : 'hover:from-orange-500 hover:to-orange-400 hover:shadow-orange-500/40 hover:-translate-y-0.5 active:scale-95'
            }`}
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Zap className="w-4 h-4 fill-white" />
            )}
            {isGenerating ? 'Generating...' : 'Generate Visuals'}
          </button>
          
          {/* 模型选择 - 增加一点质感 */}
          <div className="relative group/select">
            <select className="h-10 appearance-none bg-[#0f172a] border border-white/10 text-xs font-medium text-slate-300 pl-4 pr-10 rounded-lg focus:outline-none hover:border-orange-500/50 cursor-pointer transition-colors w-32">
              <option>Flux Pro</option>
              <option>Midjourney</option>
              <option>Stable Video</option>
            </select>
            <Layers className="absolute right-3 top-3 w-4 h-4 text-slate-500 pointer-events-none group-hover/select:text-orange-400 transition-colors" />
          </div>
        </div>

        {outputImage && (
          <div className="rounded-lg overflow-hidden border border-white/10 mt-4">
            <img src={outputImage} alt="Generated output" className="w-full object-cover" />
          </div>
        )}
      </div>

      {/* 底部连接点 */}
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="!w-4 !h-4 !bg-[#0f172a] !border-2 !border-orange-500 !bottom-[-8px] transition-all hover:!bg-orange-500 hover:!scale-125" 
      />
    </div>
  );
};

export { GenNode };
export default GenNode;
