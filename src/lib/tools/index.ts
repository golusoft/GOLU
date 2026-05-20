import type { ToolConfig, ToolCategorySlug } from '../types';
import { imageTools } from './image-tools';
import { pdfTools } from './pdf-tools';

export const allTools: ToolConfig[] = [...imageTools, ...pdfTools];

const slugMap = new Map<string, ToolConfig>(allTools.map((t) => [t.slug, t]));

export function getToolBySlug(slug: string): ToolConfig | undefined {
  return slugMap.get(slug);
}

export function getToolsByCategory(category: ToolCategorySlug): ToolConfig[] {
  return allTools.filter((t) => t.category === category);
}

export function getTrendingTools(limit = 12): ToolConfig[] {
  return allTools.filter((t) => t.trending).slice(0, limit);
}

export function getNewTools(limit = 12): ToolConfig[] {
  return allTools.filter((t) => t.isNew).slice(0, limit);
}

export function getRelatedTools(tool: ToolConfig, limit = 6): ToolConfig[] {
  const explicit = (tool.related ?? [])
    .map((s) => slugMap.get(s))
    .filter((t): t is ToolConfig => Boolean(t));
  if (explicit.length >= limit) return explicit.slice(0, limit);
  const sameCat = allTools
    .filter((t) => t.category === tool.category && t.slug !== tool.slug && !explicit.includes(t))
    .slice(0, limit - explicit.length);
  return [...explicit, ...sameCat];
}

export function searchTools(query: string, limit = 50): ToolConfig[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return allTools
    .map((t) => {
      const hay = (
        t.title +
        ' ' +
        t.tagline +
        ' ' +
        t.description +
        ' ' +
        t.keywords.join(' ')
      ).toLowerCase();
      let score = 0;
      if (t.title.toLowerCase().includes(q)) score += 10;
      if (t.keywords.some((k) => k.toLowerCase().includes(q))) score += 6;
      if (hay.includes(q)) score += 1;
      return { tool: t, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.tool);
}

export { imageTools, pdfTools };
