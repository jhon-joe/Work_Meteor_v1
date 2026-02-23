'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function createProject(name: string): Promise<string> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('projects')
    .insert({ name })
    .select('id')
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? 'Failed to create project');
  }

  return data.id;
}

export async function getRecentProjects() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(4);

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function deleteProject(projectId: string): Promise<void> {
  const supabase = await createClient();

  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', projectId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/[locale]/projects', 'page');
}

export async function updateProjectName(projectId: string, newName: string): Promise<void> {
  const supabase = await createClient();

  const { error } = await supabase
    .from('projects')
    .update({ name: newName })
    .eq('id', projectId);

  if (error) {
    throw new Error(error.message);
  }
}
