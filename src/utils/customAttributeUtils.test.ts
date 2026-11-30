import { describe, it, expect } from 'vitest';
import {
  parseMeterValue,
  parseBooleanValue,
  getAttributeType,
  getAvailableAttributeCategories,
  getAttributeCategory,
  getAttributesForCategory,
  renameCustomAttributeAcrossWorld,
  matchesAttrFilter
} from './customAttributeUtils';
import { WorldData } from '../types';

describe('customAttributeUtils', () => {
  it('parses meter values like 85/100 accurately', () => {
    expect(parseMeterValue('85/100')).toEqual({ current: 85, max: 100, percent: 85 });
    expect(parseMeterValue('150 / 100')).toEqual({ current: 150, max: 100, percent: 100 });
    expect(parseMeterValue('plain text')).toBeNull();
  });

  it('parses boolean values', () => {
    expect(parseBooleanValue('Yes')).toBe(true);
    expect(parseBooleanValue('true')).toBe(true);
    expect(parseBooleanValue('✓')).toBe(true);
    expect(parseBooleanValue('No')).toBe(false);
    expect(parseBooleanValue('false')).toBe(false);
  });

  it('resolves attribute type from entity override or realm category template', () => {
    const world: Pick<WorldData, 'customAttributeTemplates'> = {
      customAttributeTemplates: {
        character: [{ key: 'Mana', type: 'number' }]
      }
    };
    expect(getAttributeType({ type: 'character', customAttributeTypes: { Rank: 'tag' } }, world, 'Rank')).toBe('tag');
    expect(getAttributeType({ type: 'character' }, world, 'Mana')).toBe('number');
    expect(getAttributeType({ type: 'character' }, world, 'Unknown')).toBe('text');
  });

  it('renames a custom attribute key across all entities, templates, and pinned list', () => {
    const world: WorldData = {
      name: 'Test',
      entities: [
        {
          id: 'c1',
          name: 'Iruma',
          type: 'character',
          tags: [],
          lastModified: 1,
          customAttributes: { 'Mana Rank': 'He', 'Other': '1' },
          customAttributeTypes: { 'Mana Rank': 'tag' }
        },
        {
          id: 'c2',
          name: 'Alice',
          type: 'character',
          tags: [],
          lastModified: 1,
          customAttributes: { 'Mana Rank': 'Daleth' }
        }
      ],
      trash: [],
      mapConnections: [],
      worldPhase: 'golden',
      customAttributeTemplates: {
        character: [{ key: 'Mana Rank', type: 'tag' }]
      },
      pinnedCustomAttributes: ['Mana Rank']
    };

    const renamed = renameCustomAttributeAcrossWorld(world, 'Mana Rank', 'Demon Rank');
    expect(renamed.entities[0].customAttributes).toEqual({ 'Demon Rank': 'He', 'Other': '1' });
    expect(renamed.entities[0].customAttributeTypes).toEqual({ 'Demon Rank': 'tag' });
    expect(renamed.entities[1].customAttributes).toEqual({ 'Demon Rank': 'Daleth' });
    expect(renamed.customAttributeTemplates?.character?.[0].key).toBe('Demon Rank');
    expect(renamed.pinnedCustomAttributes).toEqual(['Demon Rank']);
  });

  it('resolves and filters custom attributes by viewer section category', () => {
    const cats = getAvailableAttributeCategories('character');
    expect(cats.some(c => c.id === 'vitals')).toBe(true);
    expect(cats.some(c => c.id === 'interpersonal')).toBe(true);
    expect(cats[0].id).toBe('custom');

    const entity = {
      type: 'character' as const,
      customAttributes: {
        'Demon Rank': 'He (5)',
        'Soulmate Pact': 'Clara',
        'Favorite Snack': 'Hellberries'
      },
      customAttributeCategories: {
        'Demon Rank': 'vitals',
        'Soulmate Pact': 'interpersonal'
      }
    };

    expect(getAttributeCategory(entity, undefined, 'Demon Rank')).toBe('vitals');
    expect(getAttributeCategory(entity, undefined, 'Favorite Snack')).toBe('custom');
    expect(getAttributesForCategory(entity, undefined, 'vitals')).toEqual([['Demon Rank', 'He (5)']]);
    expect(getAttributesForCategory(entity, undefined, 'interpersonal')).toEqual([['Soulmate Pact', 'Clara']]);
    expect(getAttributesForCategory(entity, undefined, 'custom')).toEqual([['Favorite Snack', 'Hellberries']]);
  });

  it('supports attr: meter range and value filtering', () => {
    const attrs = {
      'Ring Charge': '85/100',
      'Mana': '40',
      'Rank': 'He (5)'
    };
    expect(matchesAttrFilter(attrs, 'ring>=80')).toBe(true);
    expect(matchesAttrFilter(attrs, 'ring>90')).toBe(false);
    expect(matchesAttrFilter(attrs, 'mana<=40')).toBe(true);
    expect(matchesAttrFilter(attrs, 'mana<40')).toBe(false);
    expect(matchesAttrFilter(attrs, 'rank=he')).toBe(true);
    expect(matchesAttrFilter(attrs, 'mana')).toBe(true);
    expect(matchesAttrFilter(undefined, 'mana>=10')).toBe(false);
  });
});
