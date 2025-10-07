import { notFound } from 'next/navigation';
import { getHallBySlug, getAllHallSlugs } from '@/lib/halls';
import { Accordion } from '@/components/ui/accordion';
import { ArrowLeft, Mail, Phone, Clock, MapPin, ExternalLink, Package, Key, Users, Printer } from 'lucide-react';
import Link from 'next/link';

interface HallPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const slugs = await getAllHallSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export default async function HallPage({ params }: HallPageProps) {
  const hall = await getHallBySlug(params.slug);

  if (!hall) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sticky Header */}
      <header className="sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              aria-label="Back to halls list"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back</span>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900">{hall.name}</h1>
              {hall.address && (
                <p className="text-sm text-gray-500">{hall.address}</p>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          {/* Quick Essentials - Simplified */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Essentials</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                <Package className="h-5 w-5 text-orange-600" />
                <div>
                  <div className="font-medium text-gray-900 text-sm">Packages</div>
                  <div className="text-xs text-gray-600">{hall.locations.packages.label}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Key className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="font-medium text-gray-900 text-sm">Keys</div>
                  <div className="text-xs text-gray-600">{hall.locations.keys.label}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <Users className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium text-gray-900 text-sm">Common Room</div>
                  <div className="text-xs text-gray-600">{hall.locations.common.label}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                <Printer className="h-5 w-5 text-purple-600" />
                <div>
                  <div className="font-medium text-gray-900 text-sm">Supplies</div>
                  <div className="text-xs text-gray-600">{hall.locations.supplies.label}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Details - All Collapsed by Default */}
          <div className="space-y-3">
            {/* Locations */}
            <Accordion title="📍 Detailed Locations">
              <div className="space-y-3">
                {Object.entries(hall.locations).map(([key, location]) => {
                  const labels = {
                    packages: 'Packages',
                    keys: 'Keys',
                    common: 'Common Room',
                    supplies: 'Supplies',
                  };
                  
                  return (
                    <div key={key} className="bg-gray-50 p-3 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-1">
                        {labels[key as keyof typeof labels]}
                      </h4>
                      <p className="text-gray-600 text-sm mb-1">{location.label}</p>
                      {location.howToAccess && (
                        <p className="text-xs text-gray-500">
                          <strong>Access:</strong> {location.howToAccess}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </Accordion>

            {/* Rules */}
            {hall.rules.length > 0 && (
              <Accordion title="📋 Rules">
                <ul className="space-y-2">
                  {hall.rules.map((rule, index) => (
                    <li key={index} className="text-sm text-gray-600">
                      • {rule}
                    </li>
                  ))}
                </ul>
              </Accordion>
            )}

            {/* Quick Tips */}
            {hall.quickTips.length > 0 && (
              <Accordion title="💡 Quick Tips">
                <ul className="space-y-2">
                  {hall.quickTips.map((tip, index) => (
                    <li key={index} className="text-sm text-gray-600">
                      • {tip}
                    </li>
                  ))}
                </ul>
              </Accordion>
            )}

            {/* Clerk Contact */}
            <Accordion title="👤 Clerk Contact">
              <div className="space-y-3">
                {hall.clerk.name && hall.clerk.name !== '—' && (
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-orange-600 font-medium text-sm">
                        {hall.clerk.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{hall.clerk.name}</p>
                      <p className="text-xs text-gray-500">Housing Clerk</p>
                    </div>
                  </div>
                )}
                
                <div className="space-y-2">
                  {hall.clerk.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <a
                        href={`mailto:${hall.clerk.email}`}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        {hall.clerk.email}
                      </a>
                    </div>
                  )}
                  
                  {hall.clerk.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <a
                        href={`tel:${hall.clerk.phone}`}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        {hall.clerk.phone}
                      </a>
                    </div>
                  )}
                  
                  {hall.clerk.officeHours && (
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{hall.clerk.officeHours}</span>
                    </div>
                  )}
                </div>
              </div>
            </Accordion>

            {/* Map Link */}
            {hall.mapUrl && (
              <Accordion title="🗺️ Building Map">
                <a
                  href={hall.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors text-sm"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Open Building Map</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </Accordion>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
