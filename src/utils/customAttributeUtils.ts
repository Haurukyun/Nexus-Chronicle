import { EntityType, WorldData, WorldEntity } from '../types';

export type CustomAttributeType = 'text' | 'number' | 'tag' | 'boolean';

export interface CustomAttributeTemplate {
    key: string;
    type?: CustomAttributeType;
    category?: string;
}

export interface AttributeCategoryOption {
    id: string;
    label: string;
}

/**
 * Returns the available viewer section categories a custom attribute can be placed under
 * for a given entity type. `'custom'` is always the default fallback section.
 */
export function getAvailableAttributeCategories(entityType?: EntityType): AttributeCategoryOption[] {
    const base: AttributeCategoryOption[] = [
        { id: 'custom', label: 'Custom Attributes (Default)' }
    ];

    if (entityType === 'character') {
        return [
            ...base,
            { id: 'vitals', label: 'Vital Records' },
            { id: 'psychology', label: 'Personality & Psychology' },
            { id: 'interpersonal', label: 'Interpersonal Web' },
            { id: 'affiliations', label: 'Affiliations & Connections' },
            { id: 'inventory', label: 'Inventory & Conditions' },
            { id: 'lore', label: 'Lore & Description' }
        ];
    }

    if (entityType === 'location') {
        return [
            ...base,
            { id: 'vitals', label: 'Geographic Vitals' },
            { id: 'atmosphere', label: 'Atmosphere & Hazards' },
            { id: 'governance', label: 'Governance & Economy' },
            { id: 'lore', label: 'Lore & Description' }
        ];
    }

    if (entityType === 'organization' || entityType === 'political' || entityType === 'religious' || entityType === 'magic' || entityType === 'science') {
        return [
            ...base,
            { id: 'vitals', label: 'Faction / System Vitals' },
            { id: 'laws', label: 'Laws, Tenets & Identity' },
            { id: 'lore', label: 'Lore & Description' }
        ];
    }

    if (entityType === 'item' || entityType === 'ability' || entityType === 'tech') {
        return [
            ...base,
            { id: 'vitals', label: 'Core Specifications' },
            { id: 'laws', label: 'Mechanics & Limitations' },
            { id: 'lore', label: 'Lore & Description' }
        ];
    }

    return [
        ...base,
        { id: 'vitals', label: 'Overview & Vitals' },
        { id: 'lore', label: 'Lore & Description' }
    ];
}

export function getAttributeCategory(
    entity: Pick<WorldEntity, 'type' | 'customAttributeCategories'>,
    world: Pick<WorldData, 'customAttributeTemplates'> | undefined,
    key: string
): string {
    const explicit = entity.customAttributeCategories?.[key];
    if (explicit) return explicit;
    const tpl = world?.customAttributeTemplates?.[entity.type]?.find(
        (t) => t.key.toLowerCase() === key.toLowerCase()
    );
    return tpl?.category || 'custom';
}

export function getAttributesForCategory(
    entity: Pick<WorldEntity, 'type' | 'customAttributes' | 'customAttributeCategories'>,
    world: Pick<WorldData, 'customAttributeTemplates'> | undefined,
    categoryId: string
): Array<[string, string]> {
    if (!entity.customAttributes) return [];
    const validIds = new Set(getAvailableAttributeCategories(entity.type).map((c) => c.id));
    return Object.entries(entity.customAttributes).filter(([key, val]) => {
        if (val === undefined || val === null || String(val).trim() === '') return false;
        const resolved = getAttributeCategory(entity, world, key);
        const normalized = validIds.has(resolved) ? resolved : 'custom';
        return normalized === categoryId;
    });
}

export function getAttributeType(
    entity: Pick<WorldEntity, 'type' | 'customAttributeTypes'>,
    world: Pick<WorldData, 'customAttributeTemplates'> | undefined,
    key: string
): CustomAttributeType {
    const explicit = entity.customAttributeTypes?.[key];
    if (explicit) return explicit;
    const tpl = world?.customAttributeTemplates?.[entity.type]?.find(
        (t) => t.key.toLowerCase() === key.toLowerCase()
    );
    return tpl?.type || 'text';
}

export function parseMeterValue(raw: string): { current: number; max: number; percent: number } | null {
    const match = String(raw || '').trim().match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
    if (!match) return null;
    const current = parseFloat(match[1]);
    const max = parseFloat(match[2]);
    if (isNaN(current) || isNaN(max) || max <= 0) return null;
    const percent = Math.min(100, Math.max(0, (current / max) * 100));
    return { current, max, percent };
}

export function parseBooleanValue(raw: string): boolean {
    const clean = String(raw || '').trim().toLowerCase();
    return clean === 'true' || clean === 'yes' || clean === '1' || clean === '✓' || clean === 'on';
}

/**
 * Renames a custom attribute key across all entities in the world,
 * as well as in category templates and pinned custom attributes.
 */
export function renameCustomAttributeAcrossWorld(
    world: WorldData,
    oldKey: string,
    newKey: string
): WorldData {
    const trimmedNew = newKey.trim();
    if (!trimmedNew || oldKey === trimmedNew) return world;

    const updatedEntities = world.entities.map((ent) => {
        if (!ent.customAttributes || !(oldKey in ent.customAttributes)) return ent;

        const nextAttrs: Record<string, string> = {};
        for (const [k, v] of Object.entries(ent.customAttributes)) {
            if (k === oldKey) {
                nextAttrs[trimmedNew] = v;
            } else if (k !== trimmedNew) {
                nextAttrs[k] = v;
            }
        }

        let nextTypes = ent.customAttributeTypes;
        if (nextTypes && oldKey in nextTypes) {
            nextTypes = { ...nextTypes };
            nextTypes[trimmedNew] = nextTypes[oldKey];
            delete nextTypes[oldKey];
        }

        let nextCategories = ent.customAttributeCategories;
        if (nextCategories && oldKey in nextCategories) {
            nextCategories = { ...nextCategories };
            nextCategories[trimmedNew] = nextCategories[oldKey];
            delete nextCategories[oldKey];
        }

        let nextNotes = ent.customAttributeNotes;
        if (nextNotes && oldKey in nextNotes) {
            nextNotes = { ...nextNotes };
            nextNotes[trimmedNew] = nextNotes[oldKey];
            delete nextNotes[oldKey];
        }

        return {
            ...ent,
            customAttributes: nextAttrs,
            ...(nextTypes ? { customAttributeTypes: nextTypes } : {}),
            ...(nextCategories ? { customAttributeCategories: nextCategories } : {}),
            ...(nextNotes ? { customAttributeNotes: nextNotes } : {})
        };
    });

    let nextTemplates = world.customAttributeTemplates;
    if (nextTemplates) {
        nextTemplates = { ...nextTemplates };
        (Object.keys(nextTemplates) as EntityType[]).forEach((t) => {
            const list = nextTemplates?.[t];
            if (list && list.some((item) => item.key === oldKey)) {
                nextTemplates![t] = list.map((item) =>
                    item.key === oldKey ? { ...item, key: trimmedNew } : item
                );
            }
        });
    }

    const nextPinned = world.pinnedCustomAttributes?.map((k) =>
        k === oldKey ? trimmedNew : k
    );

    return {
        ...world,
        entities: updatedEntities,
        ...(nextTemplates ? { customAttributeTemplates: nextTemplates } : {}),
        ...(nextPinned ? { pinnedCustomAttributes: Array.from(new Set(nextPinned)) } : {})
    };
}

/**
 * Matches an `attr:` sidebar search term against an entity's customAttributes.
 * Supports `key>=num`, `key<=num`, `key>num`, `key<num`, `key=val`, or plain `term`.
 * For meter values like `85/100`, numeric comparisons evaluate against the current value (`85`).
 */
export function matchesAttrFilter(
    customAttributes: Record<string, string> | undefined,
    attrTerm: string
): boolean {
    if (!customAttributes) return false;
    const term = attrTerm.trim().toLowerCase();
    if (!term) return Object.keys(customAttributes).length > 0;

    const rangeMatch = term.match(/^(.+?)(>=|<=|>|<|=)(.+)$/);
    if (rangeMatch) {
        const keyQuery = rangeMatch[1].trim();
        const op = rangeMatch[2];
        const rawTarget = rangeMatch[3].trim();

        return Object.entries(customAttributes).some(([key, val]) => {
            if (!key.toLowerCase().includes(keyQuery)) return false;
            const valStr = String(val).trim();

            if (op === '=') {
                return valStr.toLowerCase().includes(rawTarget);
            }

            const targetNum = Number(rawTarget);
            if (Number.isNaN(targetNum)) return false;

            const meter = parseMeterValue(valStr);
            const numVal = meter ? meter.current : parseFloat(valStr);
            if (Number.isNaN(numVal)) return false;

            if (op === '>=') return numVal >= targetNum;
            if (op === '<=') return numVal <= targetNum;
            if (op === '>') return numVal > targetNum;
            if (op === '<') return numVal < targetNum;
            return false;
        });
    }

    return Object.entries(customAttributes).some(([key, val]) =>
        key.toLowerCase().includes(term) || String(val).toLowerCase().includes(term)
    );
}
