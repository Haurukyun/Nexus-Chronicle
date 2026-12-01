import { WorldEntity, Character } from '../types';

export interface CategorizedBacklinks {
    // Relationships
    parents: string[];      // Entities that listed target as a child
    children: string[];     // Entities that listed target as a parent
    friends: string[];      // Entities that listed target as a friend
    allies: string[];       // Alias for friends
    enemies: string[];      // Entities that listed target as an enemy
    relatives: string[];    // Entities that listed target as a relative
    complicated: string[];  // Entities that listed target as complicated
    
    // World Connections
    lore: string[];
    myths: string[];
    events: string[];
    locations: string[];    // Sub-locations or related entities
    cultures: string[];
    
    // Character Specific / Complements
    residents: string[];    // Entries that listed target (Location) as Residence
    natives: string[];      // Entries that listed target (Location) as Origin
    passedHere: string[];   // Entries that listed target (Location) as Place of Demise
    
    practitioners: string[]; // Entries that listed target (Occupation/Skill) as theirs
    members: string[];       // Entries that listed target (Species/Group) as theirs
    
    // Lineage & Succession
    predecessors: string[]; // Entities that listed target as succeeding (ancestor/predecessor)
    successors: string[];   // Entities that listed target as preceding (descendant/successor)
    
    // Dependencies & Crafting
    prerequisites: string[]; // Required abilities/resources that target lists or needs
    unlocks: string[];       // Entities that target enables or creates
    
    containedIn: string[];   // Entities that listed target as a tag or "belongsUnder"
    referencedIn: string[];  // General fallback
}

export function getCategorizedBacklinks(targetId: string, allEntities: WorldEntity[]): CategorizedBacklinks {
    const results: CategorizedBacklinks = {
        parents: [], children: [], friends: [], allies: [], enemies: [], relatives: [], complicated: [],
        lore: [], myths: [], events: [], locations: [], cultures: [],
        residents: [], natives: [], passedHere: [], 
        practitioners: [], members: [],
        predecessors: [], successors: [], prerequisites: [], unlocks: [],
        containedIn: [], referencedIn: []
    };

    if (!targetId) return results;

    allEntities.forEach(entity => {
        if (entity.id === targetId) return;

        // Symmetric and basic complementary logic
        const asAny = entity as any;
        if (entity.parentIds?.includes(targetId) || asAny.parentsOfCharacter?.includes(targetId)) results.children.push(entity.id);
        // parentId set by sidebar drag: treat as child of that parent character
        if (entity.type === 'character' && entity.parentId === targetId) results.children.push(entity.id);
        if (entity.childrenIds?.includes(targetId) || asAny.childOfCharacter?.includes(targetId)) results.parents.push(entity.id);
        if (entity.friendIds?.includes(targetId) || asAny.allyResCharacter?.includes(targetId)) results.friends.push(entity.id);
        if (entity.enemyIds?.includes(targetId) || asAny.enemydResCharacter?.includes(targetId)) results.enemies.push(entity.id);
        if (entity.relativeIds?.includes(targetId) || asAny.relativesOfCharacter?.includes(targetId)) results.relatives.push(entity.id);
        if (entity.complicatedWithIds?.includes(targetId) || asAny.complicatedResCharacter?.includes(targetId)) results.complicated.push(entity.id);
        
        if (entity.loreNoteIds?.includes(targetId) || asAny.pairedConnectedNotes?.includes(targetId) || asAny.pairedConnectedNote?.includes(targetId)) results.lore.push(entity.id);
        if (entity.mythIds?.includes(targetId) || asAny.pairedConnectedMyths?.includes(targetId) || asAny.pairedMyths?.includes(targetId) || asAny.pairedOtherMyths?.includes(targetId)) results.myths.push(entity.id);
        if (entity.eventIds?.includes(targetId) || asAny.pairedEvent?.includes(targetId) || asAny.pairedEvents?.includes(targetId) || asAny.connectedEvents?.includes(targetId)) results.events.push(entity.id);
        if (entity.locationIds?.includes(targetId) || asAny.pairedConnectedPlaces?.includes(targetId) || asAny.pairedLocations?.includes(targetId) || asAny.connectedLocations?.includes(targetId) || asAny.neighbourLocations?.includes(targetId) || asAny.neighbouringLocationIds?.includes(targetId) || asAny.otherConnectedLocationIds?.includes(targetId)) results.locations.push(entity.id);
        if (entity.cultureIds?.includes(targetId) || asAny.relatedCultures?.includes(targetId) || asAny.localCultureIds?.includes(targetId)) results.cultures.push(entity.id);

        if (entity.parentId === targetId || entity.belongsUnderId === targetId || entity.parentDoc?.includes(targetId)) results.containedIn.push(entity.id);

        // Lineage & Historical Succession
        if (asAny.succedingLocations?.includes(targetId) || asAny.succeedingLocationIds?.includes(targetId) || asAny.succeedingLocations?.includes(targetId)) results.predecessors.push(entity.id);
        if (asAny.preceedingLocations?.includes(targetId) || asAny.precedingLocationIds?.includes(targetId) || asAny.precedingLocations?.includes(targetId)) results.successors.push(entity.id);
        if (asAny.evolvedIntoRaces?.includes(targetId)) results.predecessors.push(entity.id);
        if (asAny.evolvedFromRaces?.includes(targetId)) results.successors.push(entity.id);
        if (asAny.followingLanguages?.includes(targetId)) results.predecessors.push(entity.id);
        if (asAny.predecessorLanguages?.includes(targetId)) results.successors.push(entity.id);
        if (asAny.succedingCultures?.includes(targetId) || asAny.succeedingCultures?.includes(targetId)) results.predecessors.push(entity.id);
        if (asAny.preceedingCultures?.includes(targetId) || asAny.precedingCultures?.includes(targetId)) results.successors.push(entity.id);
        if (asAny.succedingPolGroup?.includes(targetId) || asAny.succedingOtherGroup?.includes(targetId) || asAny.succedingRelGroup?.includes(targetId) || asAny.succedingMagicGroup?.includes(targetId) || asAny.succedingTechGroup?.includes(targetId)) {
            results.predecessors.push(entity.id);
        }
        if (asAny.preceedingPolGroup?.includes(targetId) || asAny.preceedingOtherGroup?.includes(targetId) || asAny.preceedingRelGroup?.includes(targetId) || asAny.preceedingMagicGroup?.includes(targetId) || asAny.preceedingTechGroup?.includes(targetId)) {
            results.successors.push(entity.id);
        }

        // Prerequisites & Crafting Chains
        if (asAny.prerequisiteSkills?.includes(targetId)) results.unlocks.push(entity.id);
        if (asAny.postrequisiteSkills?.includes(targetId)) results.prerequisites.push(entity.id);
        if (asAny.madeFromResources?.includes(targetId)) results.unlocks.push(entity.id);
        if (asAny.madeIntoResources?.includes(targetId)) results.prerequisites.push(entity.id);

        // Character specific
        if (entity.type === 'character') {
            const char = entity as Character;
            const res = char.pairedCurrentLocationNew || [];
            if (res.includes(targetId) || char.pairedCurrentLocation === targetId) results.residents.push(entity.id);

            const orig = char.pairedOriginLocationNew || [];
            if (orig.includes(targetId) || char.pairedOriginLocation === targetId) results.natives.push(entity.id);

            const dem = char.pairedDemiseLocationNew || [];
            if (dem.includes(targetId) || char.pairedDemiseLocation === targetId) results.passedHere.push(entity.id);
            
            const prof = char.pairedProfession || [];
            if (prof.includes(targetId)) results.practitioners.push(entity.id);

            const race = char.pairedRace || [];
            if (race.includes(targetId)) results.members.push(entity.id);
            
            const skills = char.pairedSkills || [];
            if (skills.includes(targetId)) results.practitioners.push(entity.id);

            const magicTech = [...(char.pairedMagic || []), ...(char.pairedTech || [])];
            if (magicTech.includes(targetId)) results.practitioners.push(entity.id);

            const items = char.pairedConnectedItems || [];
            if (items.includes(targetId)) results.referencedIn.push(entity.id);

            if (char.pairedResources?.includes(targetId)) results.referencedIn.push(entity.id);
            if (char.pairedLanguage?.includes(targetId)) results.referencedIn.push(entity.id);

            // Character group connections
            const charMembers = [
                ...(char.leadingPoliticalLeaders || []),
                ...(char.leadingOtherLeaders || []),
                ...(char.leadingReligiousLeaders || []),
                ...(char.leadingMagicalLeaders || []),
                ...(char.leadingTechLeaders || []),
                ...(char.pairedBelongingPolGroup || []),
                ...(char.pairedBelongingOtherGroups || []),
                ...(char.pairedBelongingRelGroup || []),
                ...(char.pairedBelongingMagicGroup || []),
                ...(char.pairedBelongingTechGroup || []),
            ];
            if (charMembers.includes(targetId)) results.members.push(entity.id);

            const charAllies = [
                ...(char.pairedAllyPolGroup || []),
                ...(char.pairedAllyOtherGroups || []),
                ...(char.pairedAllyRelGroup || []),
                ...(char.pairedAllyMagicGroup || []),
                ...(char.pairedAllyTechGroup || []),
            ];
            if (charAllies.includes(targetId)) results.friends.push(entity.id);

            const charEnemies = [
                ...(char.pairedEnemyPolGroup || []),
                ...(char.pairedEnemyOtherGroups || []),
                ...(char.pairedEnemyRelGroup || []),
                ...(char.pairedEnemyMagicGroup || []),
                ...(char.pairedEnemyTechGroup || []),
            ];
            if (charEnemies.includes(targetId)) results.enemies.push(entity.id);

            const charConnected = [
                ...(char.pairedConnectionPolGroup || []),
                ...(char.pairedConnectionOtherGroups || []),
                ...(char.pairedConnectionRelGroup || []),
                ...(char.pairedConnectionMagicGroup || []),
                ...(char.pairedConnectionTechGroup || []),
            ];
            if (charConnected.includes(targetId)) results.referencedIn.push(entity.id);
        }

        // Location specific connections
        if (entity.type === 'location') {
            const loc = entity as any;
            if (loc.livingCharacterIds?.includes(targetId) || loc.pairedCurrentCharactersNew?.includes(targetId)) results.residents.push(entity.id);
            if (loc.originatedCharacterIds?.includes(targetId) || loc.pairedOriginCharactersNew?.includes(targetId)) results.natives.push(entity.id);
            if (loc.deceasedCharacterIds?.includes(targetId) || loc.pairedDemiseCharactersNew?.includes(targetId)) results.passedHere.push(entity.id);
            if (loc.connectedCharacterIds?.includes(targetId) || loc.pairedConnectedCharacter?.includes(targetId)) results.referencedIn.push(entity.id);
            if (loc.localSpeciesIds?.includes(targetId) || loc.pairedConnectedRaces?.includes(targetId)) results.members.push(entity.id);
            if (loc.commonOccupationIds?.includes(targetId) || loc.connectedProfessions?.includes(targetId)) results.practitioners.push(entity.id);
        }

        // Species specific connections
        if (entity.type === 'species') {
            const spec = entity as any;
            if (spec.pairedCharacter?.includes(targetId)) results.members.push(entity.id);
            if (spec.relatedRaces?.includes(targetId)) results.relatives.push(entity.id);
            if (spec.pairedConnectedPlaces?.includes(targetId)) results.locations.push(entity.id);
            if (spec.commonProfessions?.includes(targetId)) results.practitioners.push(entity.id);
        }

        // Occupation specific connections
        if (entity.type === 'occupation') {
            const occ = entity as any;
            if (occ.pairedCharacter?.includes(targetId)) results.practitioners.push(entity.id);
            if (occ.relatedProfessions?.includes(targetId)) results.relatives.push(entity.id);
            if (occ.connectedLocations?.includes(targetId)) results.locations.push(entity.id);
            if (occ.commonRaces?.includes(targetId)) results.members.push(entity.id);
        }

        // Ability / Skill specific connections
        if (entity.type === 'ability') {
            const ab = entity as any;
            if (ab.pairedCharacterSkills?.includes(targetId) || ab.pairedCharacter?.includes(targetId)) results.practitioners.push(entity.id);
        }

        // Item specific connections
        if (entity.type === 'item') {
            const item = entity as any;
            if (item.pairedConnectedCharacter?.includes(targetId) || item.pairedCharacter?.includes(targetId)) results.referencedIn.push(entity.id);
        }

        // Group Connections (Deep scan across standard structure)
        if (entity.groupConnections && typeof entity.groupConnections === 'object') {
            try {
                Object.entries(entity.groupConnections).forEach(([_, roles]) => {
                    if (roles && typeof roles === 'object') {
                        Object.entries(roles as any).forEach(([role, ids]) => {
                            if (Array.isArray(ids) && ids.includes(targetId)) {
                                if (role === 'memberOf' || role === 'leadingFigureOf') results.members.push(entity.id);
                                else if (role === 'allyOf') results.friends.push(entity.id);
                                else if (role === 'enemyOf') results.enemies.push(entity.id);
                                else results.referencedIn.push(entity.id);
                            }
                        });
                    }
                });
            } catch (e) {
                // Ignore corrupt groupConnections
            }
        }

        // Event specific
        if (entity.type === 'event') {
            const ev = entity as any;
            if (ev.involvedEntityIds?.includes(targetId) || ev.pairedCharacter?.includes(targetId)) results.events.push(entity.id);
            if (ev.locationId === targetId || ev.pairedLocations?.includes(targetId)) results.locations.push(entity.id);
        }
    });

    results.allies = [...results.friends];

    // Deduplicate
    Object.keys(results).forEach(key => {
        results[key as keyof CategorizedBacklinks] = [...new Set(results[key as keyof CategorizedBacklinks])];
    });

    return results;
}

/**
 * Finds all other entities whose prose fields (`description`, `notes`, `privateNotes`,
 * `spoilerNotes`, `content`) mention `targetEntity` via `[[Entity Name]]` or `[[entity-id]]`.
 */
export function getProseMentionBacklinks(
    targetEntity: WorldEntity,
    allEntities: WorldEntity[],
    options?: { includePrivate?: boolean }
): string[] {
    if (!targetEntity || !Array.isArray(allEntities)) return [];
    const targetName = (targetEntity.name || '').trim().toLowerCase();
    const targetId = targetEntity.id;
    const includePrivate = options?.includePrivate ?? true;
    const mentions: string[] = [];
    const wikiLinkRegex = /\[\[([^\]]+)\]\]/g;

    for (const entity of allEntities) {
        if (!entity || entity.id === targetId) continue;
        const fields = [
            entity.description,
            entity.notes,
            (entity as any).content,
            ...(includePrivate ? [entity.privateNotes, entity.spoilerNotes] : [])
        ];
        const combined = fields.filter(f => typeof f === 'string' && f.trim().length > 0).join('\n');
        if (!combined) continue;

        wikiLinkRegex.lastIndex = 0;
        let match: RegExpExecArray | null;
        while ((match = wikiLinkRegex.exec(combined)) !== null) {
            const rawRef = match[1].split('|')[0].trim();
            if (rawRef === targetId || (targetName && rawRef.toLowerCase() === targetName)) {
                mentions.push(entity.id);
                break;
            }
        }
    }

    return [...new Set(mentions)];
}
