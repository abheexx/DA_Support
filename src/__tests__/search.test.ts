import { fuzzySearch } from '../lib/halls';
import { Hall } from '../types/hall';

// Mock hall data for testing
const mockHalls: Hall[] = [
  {
    name: 'Cypress',
    slug: 'cypress',
    aliases: ['Cypress Hall'],
    address: 'Cypress Hall, Gainesville, FL',
    mapUrl: '',
    locations: {
      packages: { label: 'Back closet', howToAccess: 'Ask clerk' },
      keys: { label: 'Drawer 2', howToAccess: 'Sign log' },
      common: { label: '1st floor lounge', howToAccess: 'DA fob' },
      supplies: { label: 'Cabinet', howToAccess: 'DA fob' }
    },
    rules: ['Quiet hours 10pm-8am'],
    quickTips: ['Prime rush: 5-7pm'],
    clerk: { name: 'Sam Lee', email: 'sam@uf.edu', phone: '352-xxx-xxxx', officeHours: 'M-F 9a-5p' }
  },
  {
    name: 'Infinity',
    slug: 'infinity',
    aliases: ['Infinity Hall'],
    address: 'Infinity Hall, Gainesville, FL',
    mapUrl: '',
    locations: {
      packages: { label: 'Mailroom', howToAccess: 'Badge + code' },
      keys: { label: 'Key box #1', howToAccess: 'Master key' },
      common: { label: '2nd floor', howToAccess: 'Booking sheet' },
      supplies: { label: 'Closet A', howToAccess: 'Ask clerk' }
    },
    rules: ['Guest sign-in after 8pm'],
    quickTips: ['Amazon bulk on Mondays'],
    clerk: { name: 'Riley Chen', email: 'riley@uf.edu', phone: '352-xxx-xxxx', officeHours: 'M-F 10a-6p' }
  }
];

describe('fuzzySearch', () => {
  it('should return all halls when query is empty', () => {
    const results = fuzzySearch(mockHalls, '');
    expect(results).toHaveLength(2);
    expect(results[0].score).toBe(1);
    expect(results[1].score).toBe(1);
  });

  it('should find exact name matches', () => {
    const results = fuzzySearch(mockHalls, 'Cypress');
    expect(results).toHaveLength(1);
    expect(results[0].hall.name).toBe('Cypress');
    expect(results[0].score).toBe(1.0);
  });

  it('should find partial name matches', () => {
    const results = fuzzySearch(mockHalls, 'Cyp');
    expect(results).toHaveLength(1);
    expect(results[0].hall.name).toBe('Cypress');
    expect(results[0].score).toBe(1.0);
  });

  it('should find alias matches', () => {
    const results = fuzzySearch(mockHalls, 'Infinity Hall');
    expect(results).toHaveLength(2); // Both halls contain "Hall" in their aliases/address
    expect(results[0].hall.name).toBe('Infinity');
    expect(results[0].score).toBe(0.8);
  });

  it('should return empty array for no matches', () => {
    const results = fuzzySearch(mockHalls, 'NonExistent');
    expect(results).toHaveLength(0);
  });

  it('should handle case insensitive search', () => {
    const results = fuzzySearch(mockHalls, 'cypress');
    expect(results).toHaveLength(1);
    expect(results[0].hall.name).toBe('Cypress');
  });

  it('should sort results by score', () => {
    const results = fuzzySearch(mockHalls, 'Hall');
    expect(results).toHaveLength(2);
    // Both should match but with different scores
    expect(results[0].score).toBeGreaterThanOrEqual(results[1].score);
  });
});
