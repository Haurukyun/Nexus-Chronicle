import { WorldData } from '../types';

export interface SidebarVitalField {
    key: string;
    label: string;
    group: 'vital' | 'typology';
    defaultEnabled: boolean;
}

export const SIDEBAR_VITAL_FIELDS: SidebarVitalField[] = [
    // Core / Normal Vital Records (enabled by default)
    { key: 'status', label: 'Status', group: 'vital', defaultEnabled: true },
    { key: 'species', label: 'Species', group: 'vital', defaultEnabled: true },
    { key: 'occupation', label: 'Occupation', group: 'vital', defaultEnabled: true },
    { key: 'sex', label: 'Gender', group: 'vital', defaultEnabled: true },
    { key: 'age', label: 'Age', group: 'vital', defaultEnabled: true },
    { key: 'heightWeight', label: 'Height / Weight', group: 'vital', defaultEnabled: true },
    { key: 'bloodType', label: 'Blood Type', group: 'vital', defaultEnabled: true },
    { key: 'powerLevel', label: 'Combat Rating', group: 'vital', defaultEnabled: true },
    { key: 'combatRole', label: 'Combat Role', group: 'vital', defaultEnabled: true },
    { key: 'alignment', label: 'Alignment', group: 'vital', defaultEnabled: true },
    { key: 'debut', label: 'Debut', group: 'vital', defaultEnabled: true },
    // Extra Vitals (off by default in sidebar, visible in Vital Records section)
    { key: 'birthDate', label: 'Birth Date', group: 'vital', defaultEnabled: false },
    { key: 'deathDate', label: 'Death Date', group: 'vital', defaultEnabled: false },
    { key: 'ethnicity', label: 'Ethnicity', group: 'vital', defaultEnabled: false },
    // Personality & Typology (disabled by default in sidebar, lives in Typology mini-category)
    { key: 'mbti', label: 'MBTI', group: 'typology', defaultEnabled: false },
    { key: 'enneagram', label: 'Enneagram', group: 'typology', defaultEnabled: false },
    { key: 'socionics', label: 'Socionics', group: 'typology', defaultEnabled: false },
    { key: 'temperament', label: 'Temperament', group: 'typology', defaultEnabled: false },
    { key: 'zodiac', label: 'Zodiac', group: 'typology', defaultEnabled: false },
];

export const DEFAULT_SIDEBAR_CHARACTER_VITALS: string[] = SIDEBAR_VITAL_FIELDS
    .filter((f) => f.defaultEnabled)
    .map((f) => f.key);

export function getEnabledSidebarVitals(world: Pick<WorldData, 'sidebarCharacterVitals'> | undefined): string[] {
    if (Array.isArray(world?.sidebarCharacterVitals)) {
        return world.sidebarCharacterVitals;
    }
    return DEFAULT_SIDEBAR_CHARACTER_VITALS;
}

export function isSidebarVitalEnabled(
    world: Pick<WorldData, 'sidebarCharacterVitals'> | undefined,
    key: string
): boolean {
    return getEnabledSidebarVitals(world).includes(key);
}

export function toggleSidebarVital(
    world: Pick<WorldData, 'sidebarCharacterVitals'> | undefined,
    key: string
): string[] {
    const current = getEnabledSidebarVitals(world);
    if (current.includes(key)) {
        return current.filter((k) => k !== key);
    }
    return [...current, key];
}

export function isCustomAttributePinned(
    world: Pick<WorldData, 'pinnedCustomAttributes'> | undefined,
    key: string
): boolean {
    return (world?.pinnedCustomAttributes || []).includes(key);
}

export function togglePinnedCustomAttribute(
    world: Pick<WorldData, 'pinnedCustomAttributes'> | undefined,
    key: string
): string[] {
    const current = world?.pinnedCustomAttributes || [];
    if (current.includes(key)) {
        return current.filter((k) => k !== key);
    }
    return [...current, key];
}
