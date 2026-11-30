import { EntityType, WorldData, WorldEntity } from '../types';

export type CustomAttributeType = 'text' | 'number' | 'tag' | 'boolean';

export interface CustomAttributeTemplate {
    key: string;
    type?: CustomAttributeType;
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

        return {
            ...ent,
            customAttributes: nextAttrs,
            ...(nextTypes ? { customAttributeTypes: nextTypes } : {})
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
