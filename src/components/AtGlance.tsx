import { Hall } from '@/types/hall';
import { Package, Key, Users, Printer } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AtGlanceProps {
  hall: Hall;
}

export function AtGlance({ hall }: AtGlanceProps) {
  const locations = [
    {
      icon: Package,
      label: 'Packages',
      value: hall.locations.packages.label,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Key,
      label: 'Keys',
      value: hall.locations.keys.label,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Users,
      label: 'Common Room',
      value: hall.locations.common.label,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Printer,
      label: 'Supplies',
      value: hall.locations.supplies.label,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">At a Glance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {locations.map((location) => {
            const Icon = location.icon;
            return (
              <div
                key={location.label}
                className={`flex items-center gap-3 p-3 rounded-lg ${location.bgColor}`}
              >
                <Icon className={`h-6 w-6 ${location.color}`} />
                <div>
                  <div className="font-medium text-gray-900">{location.label}</div>
                  <div className="text-sm text-gray-600">
                    {location.value || 'Not specified'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
