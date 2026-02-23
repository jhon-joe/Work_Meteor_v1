'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowRight, Layers, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from '@/i18n/navigation';
import { createProject } from '@/actions/projects';

export function HeroButtons() {
  const t = useTranslations();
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
    <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
      <Button
        size="lg"
        className="gap-2 text-base"
        onClick={handleCreate}
        disabled={isCreating}
      >
        {isCreating ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            正在创建...
          </>
        ) : (
          <>
            {t('hero.ctaPrimary')}
            <ArrowRight className="size-4" />
          </>
        )}
      </Button>
      <Button variant="outline" size="lg" className="gap-2 text-base">
        <Layers className="size-4" />
        {t('hero.ctaSecondary')}
      </Button>
    </div>
  );
}
