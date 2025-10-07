'use client';

import { Hall } from '@/types/hall';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Package, Key, Users, Printer } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface HallCardProps {
  hall: Hall;
}

export function HallCard({ hall }: HallCardProps) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/hall/${hall.slug}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  // Generate short tags based on locations
  const tags = [];
  if (hall.locations.packages.label) tags.push('Packages');
  if (hall.locations.keys.label) tags.push('Keys');
  if (hall.locations.common.label) tags.push('Common Room');
  if (hall.locations.supplies.label) tags.push('Supplies');

  return (
    <Card
      className="cursor-pointer transition-all hover:shadow-lg hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${hall.name} hall`}
    >
      <CardHeader>
        <CardTitle className="text-xl text-gray-900">{hall.name}</CardTitle>
        {hall.address && (
          <p className="text-sm text-gray-500">{hall.address}</p>
        )}
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-orange-600" />
            <span className="text-gray-600">{hall.locations.packages.label || 'N/A'}</span>
          </div>
          <div className="flex items-center gap-2">
            <Key className="h-4 w-4 text-blue-600" />
            <span className="text-gray-600">{hall.locations.keys.label || 'N/A'}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-green-600" />
            <span className="text-gray-600">{hall.locations.common.label || 'N/A'}</span>
          </div>
          <div className="flex items-center gap-2">
            <Printer className="h-4 w-4 text-purple-600" />
            <span className="text-gray-600">{hall.locations.supplies.label || 'N/A'}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
