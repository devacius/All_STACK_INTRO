import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { projects, notes } from '../content';
import { articleGuides } from '../details';

function noteText(id: string) {
  const sections = articleGuides[id]?.sections ?? [];
  return sections.map(({title,paragraphs=[],bullets=[]}) => [title,...paragraphs,...bullets].join('\n')).join('\n\n').split('**').join('');
}

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }

// Retained for older, unmounted components. These adapters have no network path.
export async function getProjects() { return projects.map(p => ({ id:p.id,title:p.title,description:p.summary,link:p.url ?? '',category:p.type })); }
export async function getBlogs() { return notes.map(n => ({ id:n.id,title:n.title,content:n.summary,date:'' })); }
export async function getBlog(id:string) {
  const note = notes.find(n=>n.id===id);
  return note && { id:note.id,title:note.title,content:noteText(note.id) };
}
export function useProjects() { return { isLoading:false, isError:false, data:projects.map(p=>({id:p.id,title:p.title,description:p.summary,link:p.url ?? '',category:p.type})) }; }
export function useBlogs() { return { isLoading:false, isError:false, data:notes.map(n=>({id:n.id,title:n.title,content:n.summary,date:''})) }; }
export function useBlog(id:string) {
  const note=notes.find(n=>n.id===id);
  return {isLoading:false,isError:false,data:note && {id:note.id,title:note.title,content:noteText(note.id)}};
}
