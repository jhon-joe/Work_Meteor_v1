'use client';

import { EditorTopBar } from './editor-top-bar';
import { EditorSidePanel } from './editor-side-panel';

export function EditorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-screen flex-col bg-ui-background overflow-hidden">
      <EditorTopBar />
      <div className="flex flex-1 min-h-0">
        <EditorSidePanel />
        <main className="flex-1 min-w-0 min-h-0 relative">
          {children}
        </main>
      </div>
    </div>
  );
}
