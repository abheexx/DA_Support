import { Hall, SearchResult } from '@/types/hall';

// Simple fuzzy search implementation
export function fuzzySearch(halls: Hall[], query: string): SearchResult[] {
  if (!query.trim()) {
    return halls.map(hall => ({ hall, score: 1 }));
  }

  const normalizedQuery = query.toLowerCase().trim();
  
  return halls
    .map(hall => {
      const searchableText = [
        hall.name,
        ...hall.aliases,
        hall.address
      ].join(' ').toLowerCase();

      // Simple scoring based on:
      // 1. Exact match at start of name
      // 2. Contains query
      // 3. Partial matches
      let score = 0;
      
      if (hall.name.toLowerCase().startsWith(normalizedQuery)) {
        score = 1.0;
      } else if (searchableText.includes(normalizedQuery)) {
        score = 0.8;
      } else {
        // Check for partial matches
        const words = normalizedQuery.split(' ');
        const matches = words.filter(word => 
          searchableText.includes(word)
        ).length;
        score = matches / words.length * 0.6;
      }

      return { hall, score };
    })
    .filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score);
}

// Load halls data
export async function getHalls(): Promise<Hall[]> {
  const hallsData = await import('../../data/halls.json');
  return hallsData.default;
}

// Get hall by slug
export async function getHallBySlug(slug: string): Promise<Hall | null> {
  const halls = await getHalls();
  return halls.find(hall => hall.slug === slug) || null;
}

// Get all hall slugs for static generation
export async function getAllHallSlugs(): Promise<string[]> {
  const halls = await getHalls();
  return halls.map(hall => hall.slug);
}
