import { supabase } from './supabaseClient';

export async function getProjects() {
  const { data, error } = await supabase.from('projects').select('*');
  if (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
  return data;
}

export async function addProject(project: any) {
  const { data, error } = await supabase.from('projects').insert([project]);
  if (error) {
    console.error('Error adding project:', error);
    return null;
  }
  return data;
}
