import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">Hall Not Found</h2>
          <p className="text-gray-600 mb-8">
            The hall you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
        </div>
        
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors"
          >
            <Home className="h-5 w-5" />
            Back to Halls
          </Link>
          
          <div className="text-sm text-gray-500">
            <p>Try searching for:</p>
            <p className="mt-1">
              <Link href="/" className="text-blue-600 hover:text-blue-800">
                Cypress
              </Link>
              {' • '}
              <Link href="/" className="text-blue-600 hover:text-blue-800">
                Infinity
              </Link>
              {' • '}
              <Link href="/" className="text-blue-600 hover:text-blue-800">
                Murphree
              </Link>
              {' • '}
              <Link href="/" className="text-blue-600 hover:text-blue-800">
                Keys
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
