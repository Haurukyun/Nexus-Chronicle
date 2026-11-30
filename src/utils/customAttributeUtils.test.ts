import { describe, it, expect } from 'vitest';
import {
  parseMeterValue,
  parseBooleanValue,
  getAttributeType,
  renameCustomAttributeAcrossWorld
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
});
