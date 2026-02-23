'use client';

import { AppTopBar } from './app-top-bar';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* ArtCraft-style gradient background */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.15),transparent)]" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_60%_50%_at_100%_100%,rgba(249,115,22,0.08),transparent)]" />

      <AppTopBar />

      <main className="relative pt-14">{children}</main>
    </div>
  );
}
