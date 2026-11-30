import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { CustomAttributesEditor } from './CustomAttributesEditor';
import { WorldEntity } from '../../types';

describe('CustomAttributesEditor', () => {
  const sampleEntities: WorldEntity[] = [
    {
      id: 'char-1',
      name: 'Iruma',
      type: 'character',
      tags: [],
      lastModified: 1,
      customAttributes: {
        'Demon Rank': 'He (5)',
        'Bloodline': 'None'
      }
    },
    {
      id: 'loc-1',
      name: 'Babyls',
      type: 'location',
      tags: [],
      lastModified: 1,
      customAttributes: {
        'Founding Era': 'Derkila'
      }
    }
  ];

  it('renders existing custom attributes with keys and values', () => {
    const html = renderToString(
      <CustomAttributesEditor
        attributes={{ 'Mana Affinity': 'Gluttony', 'Familiar': 'Kallego' }}
        onChange={() => {}}
        themeId="royal-codex"
        entityType="character"
        allEntities={sampleEntities}
      />
    );

    expect(html).toContain('Mana Affinity');
    expect(html).toContain('Gluttony');
    expect(html).toContain('Familiar');
    expect(html).toContain('Kallego');
  });

  it('suggests unused attribute keys from other entities in the realm', () => {
    const html = renderToString(
      <CustomAttributesEditor
        attributes={{ 'Bloodline': 'Pyrokinesis' }}
        onChange={() => {}}
        themeId="sovereign"
        entityType="character"
        allEntities={sampleEntities}
      />
    );

    expect(html).toContain('Reuse from Realm:');
    expect(html).toContain('Fill attribute name &quot;Demon Rank&quot;');
    expect(html).toContain('Fill attribute name &quot;Founding Era&quot;');
    // Already present on current entity, so should not be suggested
    expect(html).not.toContain('Fill attribute name &quot;Bloodline&quot;');
  });
});
