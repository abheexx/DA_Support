'use client';

import { useState, useEffect } from 'react';
import { Hall } from '@/types/hall';
import { getHalls, fuzzySearch } from '@/lib/halls';
import { HallCard } from '@/components/HallCard';
import { Search } from '@/components/Search';

export default function HomePage() {
  const [halls, setHalls] = useState<Hall[]>([]);
  const [filteredHalls, setFilteredHalls] = useState<Hall[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHalls = async () => {
      try {
        const hallsData = await getHalls();
        setHalls(hallsData);
        setFilteredHalls(hallsData);
      } catch (error) {
        console.error('Failed to load halls:', error);
      } finally {
        setLoading(false);
      }
    };

    loadHalls();
  }, []);

  const handleSearch = (query: string) => {
    const results = fuzzySearch(halls, query);
    setFilteredHalls(results.map(result => result.hall));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading halls...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              UF DA Desk Guide
            </h1>
            <p className="text-gray-600">
              Tap a hall, get the essentials.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search */}
        <div className="mb-8">
          <Search onSearch={handleSearch} placeholder="Search halls (e.g., 'Cypress', 'Keys', 'Murphree')..." />
        </div>

        {/* Results */}
        {filteredHalls.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No halls found</h3>
            <p className="text-gray-600">
              Try searching for &quot;Keys&quot;, &quot;Murphree&quot;, &quot;Cypress&quot;, or another hall name.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHalls.map((hall) => (
              <HallCard key={hall.slug} hall={hall} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-500 text-sm">
            <p>Built for UF Housing Desk Assistants</p>
          </div>
        </div>
      </footer>
    </div>
  );
}