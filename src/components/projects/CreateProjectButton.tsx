'use client';

import { useState } from 'react';
import { Loader2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from '@/i18n/navigation';
import { createProject } from '@/actions/projects';

export function CreateProjectButton({ label = '新建项目', size = 'default' }: { label?: string; size?: 'default' | 'sm' | 'lg' }) {
  const router = useRouter();
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = async () => {
    try {
      setIsCreating(true);
      const projectId = await createProject('未命名项目');
      router.push(`/canvas?projectId=${projectId}`);
    } catch {
      setIsCreating(false);
    }
  };

  return (
    <Button size={size} onClick={handleCreate} disabled={isCreating} className="gap-2">
      {isCreating ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
      {isCreating ? '正在创建...' : label}
    </Button>
  );
}
