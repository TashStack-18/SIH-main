import { formatLabel } from '../src/lib/utils';

describe('formatLabel', () => {
  it('turns data enums into readable text', () => {
    expect(formatLabel('HILL_STATION')).toBe('Hill station');
    expect(formatLabel('LAKE')).toBe('Lake');
    expect(formatLabel('FOOD_CULINARY')).toBe('Food & culinary');
  });

  it('leaves readable text and empty values alone', () => {
    expect(formatLabel('Hill station')).toBe('Hill station');
    expect(formatLabel('')).toBe('');
    expect(formatLabel(undefined)).toBe('');
  });
});
