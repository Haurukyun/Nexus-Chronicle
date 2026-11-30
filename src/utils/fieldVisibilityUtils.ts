import { EntityType, WorldData, WorldEntity } from '../types';

export interface ConfigurableField {
    key: string;
    label: string;
    description?: string;
}

export const CONFIGURABLE_FIELDS: Partial<Record<EntityType, ConfigurableField[]>> = {
    character: [
        { key: 'titles', label: 'Titles & Honorifics' },
        { key: 'characterStatus', label: 'Status & Alignment' },
        { key: 'combatRole', label: 'Combat Role & Debut' },
        { key: 'sex', label: 'Sex / Gender' },
        { key: 'age', label: 'Age' },
        { key: 'height', label: 'Height' },
        { key: 'weight', label: 'Weight' },
        { key: 'bloodType', label: 'Blood Type' },
        { key: 'typology', label: 'Personality & Typology (MBTI, Enneagram, Socionics)' },
        { key: 'ethnicity', label: 'Ethnicity / Sub-race' },
        { key: 'powerLevel', label: 'Combat Rating / Power Level' },
        { key: 'demise', label: 'Place & Date of Demise' },
        { key: 'knownLanguage', label: 'Known Languages' },
        { key: 'knownMagic', label: 'Known Magic & Spells' },
        { key: 'knownTech', label: 'Known Technologies / Cybernetics' },
        { key: 'possessedItems', label: 'Equipment & Possessions' },
        { key: 'possessedCurrencies', label: 'Wealth & Currencies' },
        { key: 'traits', label: 'Unique / Unusual Features' },
        { key: 'personalityTraits', label: 'Traits & Quirks' },
        { key: 'motivations', label: 'Motivations, Flaws & Mannerisms' },
        { key: 'conditions', label: 'Boons, Afflictions & Conditions' },
    ],
    location: [
        { key: 'threatLevel', label: 'Threat Level & Travel Access' },
        { key: 'climateNotes', label: 'Climate & Atmosphere' },
        { key: 'atmosphereNotes', label: 'Sensory Atmosphere' },
        { key: 'governanceAndLaws', label: 'Governance & Laws' },
        { key: 'economyAndTrade', label: 'Economy & Trade' },
        { key: 'subLocations', label: 'Districts, Wings & Sub-Locations' },
        { key: 'notableLandmarks', label: 'Notable Landmarks' },
        { key: 'defenses', label: 'Defenses & Fortifications' },
        { key: 'hazards', label: 'Hazards & Dangers' },
        { key: 'coordinates', label: 'Atlas Coordinates' },
    ],
    item: [
        { key: 'weightAndSize', label: 'Weight, Size & Origin' },
        { key: 'priceInCurrencies', label: 'Price & Cost in Currencies' },
        { key: 'traditions', label: 'Traditions & Customs' },
        { key: 'statsListRequired', label: 'Required Attributes' },
        { key: 'statsList', label: 'Provided Attributes' },
        { key: 'resources', label: 'Crafting Materials & Production' },
    ],
    organization: [
        { key: 'mottoOrCreed', label: 'Motto, Symbols & Funding' },
        { key: 'entryRequirements', label: 'Entry Requirements & Initiation' },
        { key: 'publicVsSecretAgenda', label: 'Public Face vs. Secret Agenda' },
        { key: 'hierarchyRanks', label: 'Hierarchy & Leadership Ranks' },
        { key: 'coreTenets', label: 'Core Creed & Tenets' },
        { key: 'factionAssets', label: 'Faction Assets & Strongholds' },
    ],
    political: [
        { key: 'mottoOrCreed', label: 'Motto, Symbols & Funding' },
        { key: 'entryRequirements', label: 'Entry Requirements & Citizenship' },
        { key: 'publicVsSecretAgenda', label: 'Public Face vs. Secret Agenda' },
        { key: 'hierarchyRanks', label: 'Government Positions & Titles' },
        { key: 'coreTenets', label: 'Political Ideology & Decrees' },
        { key: 'factionAssets', label: 'State Assets & Fleets' },
    ],
    religious: [
        { key: 'mottoOrCreed', label: 'Sacred Creed, Vestments & Tithes' },
        { key: 'entryRequirements', label: 'Initiation & Ordination' },
        { key: 'publicVsSecretAgenda', label: 'Public Dogma vs. Inner Mystery' },
        { key: 'hierarchyRanks', label: 'Priesthood & Clergy Orders' },
        { key: 'coreTenets', label: 'Sacred Dogma & Commandments' },
        { key: 'factionAssets', label: 'Holy Relics, Shrines & Temples' },
    ],
    species: [
        { key: 'dietAndMetabolism', label: 'Biology, Diet & Habitat' },
        { key: 'strengths', label: 'Strengths & Advantages' },
        { key: 'weaknesses', label: 'Weaknesses & Vulnerabilities' },
        { key: 'traits', label: 'Biological & Cultural Traits' },
        { key: 'traditions', label: 'Traditions & Customs' },
        { key: 'statsList', label: 'Stats & Attributes' },
    ],
    culture: [
        { key: 'valuesAndTaboos', label: 'Values, Fashion, Cuisine & Architecture' },
        { key: 'traits', label: 'Cultural Traits & Hallmarks' },
        { key: 'traditions', label: 'Traditions & Customs' },
    ],
    event: [
        { key: 'catalyst', label: 'Catalyst, Key Beats & Outcome' },
        { key: 'traditions', label: 'Commemorations & Traditions' },
    ],
    occupation: [
        { key: 'rankTiers', label: 'Career Ranks, Duties & Authority' },
        { key: 'features', label: 'Prominent Features' },
        { key: 'traditions', label: 'Traditions & Customs' },
        { key: 'statsList', label: 'Stats & Attributes' },
    ],
    condition: [
        { key: 'severityTier', label: 'Severity, Symptoms & Cure' },
        { key: 'features', label: 'Symptoms & Features' },
        { key: 'traditions', label: 'Lore & Traditions' },
        { key: 'statsList', label: 'Stat Modifiers' },
    ],
    resource: [
        { key: 'harvestMethod', label: 'Harvest, Refinement & Volatility' },
        { key: 'features', label: 'Physical Properties & Features' },
        { key: 'traditions', label: 'Traditions & Uses' },
        { key: 'statsList', label: 'Properties & Value' },
    ],
    language: [
        { key: 'writingSystem', label: 'Script, Status & Sample Phrases' },
        { key: 'languageFamily', label: 'Language Family' },
        { key: 'traditions', label: 'Traditions & Script Lore' },
    ],
    currency: [
        { key: 'denominations', label: 'Denominations, Backing & Security' },
        { key: 'traits', label: 'Minting & Physical Traits' },
        { key: 'traditions', label: 'Economic Traditions' },
    ],
    magic: [
        { key: 'magicSource', label: 'Source & Casting Medium' },
        { key: 'coreLawsAndRules', label: 'Core Laws, Costs & Signature Techniques' },
        { key: 'traditions', label: 'Traditions & Teachings' },
    ],
    science: [
        { key: 'traditions', label: 'Scientific Traditions' },
    ],
    tech: [
        { key: 'techTier', label: 'Tech Tier, Availability & Power Source' },
        { key: 'capabilities', label: 'Capabilities & Limitations' },
        { key: 'traditions', label: 'Engineering & Usage Notes' },
    ],
    ability: [
        { key: 'manaOrCost', label: 'Cost & Effect Scale' },
        { key: 'traits', label: 'Traits & Effects' },
        { key: 'traditions', label: 'Lore & Origins' },
        { key: 'statsList', label: 'Stat Modifiers & Scaling' },
    ],
    chapter: [
        { key: 'arcOrAct', label: 'Arc, Status, POV & Key Beats' },
        { key: 'content', label: 'Chapter Prose' },
    ],
    note: [
        { key: 'noteCategory', label: 'Category & Canon Status' },
        { key: 'notes', label: 'Detailed Notes' },
    ],
    myth: [
        { key: 'moralOrTheme', label: 'Theme, Historical Truth & Variants' },
        { key: 'traditions', label: 'Cultural Retellings & Traditions' },
    ],
};

/**
 * Checks if a specific field is visible according to world configuration.
 */
export function isFieldVisible(world: WorldData | undefined, type: EntityType, fieldKey: string): boolean {
    if (!world?.hiddenFields?.[type]) return true;
    return !world.hiddenFields[type]!.includes(fieldKey);
}

/**
 * Toggles a field's hidden status in world.hiddenFields.
 */
export function toggleFieldHidden(
    hiddenFields: Partial<Record<EntityType, string[]>> | undefined,
    type: EntityType,
    fieldKey: string
): Partial<Record<EntityType, string[]>> {
    const copy: Partial<Record<EntityType, string[]>> = { ...hiddenFields };
    const currentList = copy[type] ? [...copy[type]!] : [];

    if (currentList.includes(fieldKey)) {
        copy[type] = currentList.filter(k => k !== fieldKey);
    } else {
        copy[type] = [...currentList, fieldKey];
    }

    return copy;
}

/**
 * Checks if a value is consider empty (empty string, null, undefined, empty array).
 */
export function isFieldValueEmpty(val: any): boolean {
    if (val === undefined || val === null) return true;
    if (typeof val === 'string') return val.trim().length === 0;
    if (Array.isArray(val)) return val.length === 0;
    if (typeof val === 'object') {
        const keys = Object.keys(val);
        if (keys.length === 0) return true;
        return keys.every(k => isFieldValueEmpty(val[k]));
    }
    return false;
}

/**
 * Returns true if at least one of the provided field values or link arrays is non-empty.
 */
export function hasAnyContent(...values: any[]): boolean {
    return values.some(v => !isFieldValueEmpty(v));
}

/**
 * Determines whether empty fields should be auto-hidden for an entity in viewer mode.
 */
export function shouldHideEmptyFields(world: WorldData | undefined, entity?: WorldEntity): boolean {
    if (entity?.hideEmptyFieldsOverride !== undefined) {
        return entity.hideEmptyFieldsOverride;
    }
    return Boolean(world?.hideEmptyFieldsDefault);
}
