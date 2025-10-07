export interface HallLocation {
  label: string;
  howToAccess: string;
}

export interface HallLocations {
  packages: HallLocation;
  keys: HallLocation;
  common: HallLocation;
  supplies: HallLocation;
}

export interface Clerk {
  name: string;
  email: string;
  phone: string;
  officeHours: string;
}

export interface Hall {
  name: string;
  slug: string;
  aliases: string[];
  address: string;
  mapUrl: string;
  locations: HallLocations;
  rules: string[];
  quickTips: string[];
  clerk: Clerk;
}

export interface SearchResult {
  hall: Hall;
  score: number;
}
