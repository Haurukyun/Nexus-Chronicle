import { describe, it, expect } from 'vitest';
import {
  isSidebarVitalEnabled,
  toggleSidebarVital,
  isCustomAttributePinned,
  togglePinnedCustomAttribute
} from './sidebarVitalsUtils';

describe('sidebarVitalsUtils', () => {
  it('enables bloodType by default and disables typology fields by default in sidebar', () => {
    const emptyWorld = {};
    expect(isSidebarVitalEnabled(emptyWorld, 'status')).toBe(true);
    expect(isSidebarVitalEnabled(emptyWorld, 'bloodType')).toBe(true);

    expect(isSidebarVitalEnabled(emptyWorld, 'mbti')).toBe(false);
    expect(isSidebarVitalEnabled(emptyWorld, 'enneagram')).toBe(false);
    expect(isSidebarVitalEnabled(emptyWorld, 'socionics')).toBe(false);
    expect(isSidebarVitalEnabled(emptyWorld, 'temperament')).toBe(false);
    expect(isSidebarVitalEnabled(emptyWorld, 'zodiac')).toBe(false);
  });

  it('toggles vital fields on and off per-realm', () => {
    const next = toggleSidebarVital({}, 'mbti');
    expect(next).toContain('mbti');
    expect(isSidebarVitalEnabled({ sidebarCharacterVitals: next }, 'mbti')).toBe(true);

    const toggledOff = toggleSidebarVital({ sidebarCharacterVitals: next }, 'mbti');
    expect(toggledOff).not.toContain('mbti');
  });

  it('toggles pinned custom attributes per-realm', () => {
    const pinned = togglePinnedCustomAttribute({}, 'Demon Rank');
    expect(isCustomAttributePinned({ pinnedCustomAttributes: pinned }, 'Demon Rank')).toBe(true);
    const unpinned = togglePinnedCustomAttribute({ pinnedCustomAttributes: pinned }, 'Demon Rank');
    expect(isCustomAttributePinned({ pinnedCustomAttributes: unpinned }, 'Demon Rank')).toBe(false);
  });
});
