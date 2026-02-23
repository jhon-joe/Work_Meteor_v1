'use client';

import { useState } from 'react';
import { Layers, Settings, Package, ChevronLeft, ChevronRight } from 'lucide-react';

type SidePanelTab = 'nodes' | 'layers' | 'settings';

const tabs: { id: SidePanelTab; label: string; icon: React.ReactNode }[] = [
  { id: 'nodes', label: '节点', icon: <Package className="size-4" /> },
  { id: 'layers', label: '图层', icon: <Layers className="size-4" /> },
  { id: 'settings', label: '设置', icon: <Settings className="size-4" /> },
];

export function EditorSidePanel() {
  const [activeTab, setActiveTab] = useState<SidePanelTab>('nodes');
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className={`flex shrink-0 flex-col border-r border-ui-panel bg-ui-panel transition-all duration-300 ${
        collapsed ? 'w-12' : 'w-[340px]'
      }`}
    >
      {!collapsed && (
        <>
          {/* Tab bar */}
          <div className="flex border-b border-ui-panel">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-1 items-center justify-center gap-2 border-b-2 px-3 py-2.5 text-xs font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-orange-500 text-orange-400'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="flex-1 overflow-auto p-4">
            {activeTab === 'nodes' && (
              <div className="space-y-2">
                <p className="text-xs text-slate-500">可用节点</p>
                <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                  <div className="text-sm font-medium text-slate-200">AI 生成器</div>
                  <p className="mt-1 text-xs text-slate-500">拖拽到画布以添加</p>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/5 p-3 opacity-60">
                  <div className="text-sm font-medium text-slate-400">输入节点</div>
                  <p className="mt-1 text-xs text-slate-500">即将推出</p>
                </div>
              </div>
            )}
            {activeTab === 'layers' && (
              <div className="space-y-2">
                <p className="text-xs text-slate-500">画布图层</p>
                <div className="rounded-lg border border-white/10 bg-white/5 p-2 text-sm text-slate-400">
                  暂无图层
                </div>
              </div>
            )}
            {activeTab === 'settings' && (
              <div className="space-y-4">
                <p className="text-xs text-slate-500">画布设置</p>
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-400">默认模型</label>
                  <select className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200">
                    <option>Flux Pro</option>
                    <option>Midjourney</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Collapse button */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="flex items-center justify-center border-t border-ui-panel py-2 text-slate-500 transition-colors hover:bg-white/5 hover:text-slate-300"
      >
        {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
      </button>
    </div>
  );
}
