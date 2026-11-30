import React, { useMemo } from 'react';
import { Character, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay } from '../../ui';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { BulletListDisplay } from '../BulletListDisplay';
import { useWorldStore } from '../../../store/useWorldStore';
import { shouldHideEmptyFields, isFieldVisible, isFieldValueEmpty, hasAnyContent } from '../../../utils/fieldVisibilityUtils';
import { getActiveGenreTemplate, getGenreFieldLabel } from '../../../utils/genreTemplates';
import { getAttributesForCategory } from '../../../utils/customAttributeUtils';
import { CustomAttributeGrid } from '../CustomAttributeGrid';

interface Props {
    entity: Character;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const CharacterSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate, backlinks }) => {
    const theme = useWorldStore(state => state.theme);
    const isRoyal = theme === 'royal-codex';

    const renderEntityLinks = (ids: string[] | undefined, fallbackText?: string) => {
        if (!ids || ids.length === 0) {
            return <span className="text-[#3d271d] text-sm font-medium">{fallbackText || '—'}</span>;
        }
        const resolved = ids.map(id => allEntities.find((e: any) => e.id === id)).filter(Boolean);
        if (resolved.length === 0) {
            return <span className="text-[#3d271d] text-sm font-medium">{fallbackText || '—'}</span>;
        }
        return (
            <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-left">
                {resolved.map((ent: any, idx: number) => (
                    <span key={ent.id} className="inline-flex items-center">
                        <button
                            type="button"
                            onClick={() => onNavigate(ent.id)}
                            className="text-[#70121e] hover:text-[#3d0a10] font-bold hover:underline transition-colors cursor-pointer text-sm"
                            title={`Navigate to ${ent.name}`}
                        >
                            {ent.name}
                        </button>
                        {idx < resolved.length - 1 && <span className="text-[#3d271d] mr-1">,</span>}
                    </span>
                ))}
            </span>
        );
    };

    const isDeceased = Boolean(entity.deathDate?.trim() || (entity as any).dateOfDeath?.trim() || entity.deadSwitch);

    const effectiveParentIds = useMemo(() => {
        const set = new Set<string>(entity.parentsOfCharacter || []);
        if (entity.parentId && allEntities.some(e => e.id === entity.parentId && e.type === 'character')) {
            set.add(entity.parentId);
        }
        (entity.parentIds || []).forEach((id: string) => set.add(id));
        if (backlinks?.parents) backlinks.parents.forEach((id: string) => set.add(id));
        set.delete(entity.id);
        return Array.from(set);
    }, [entity.parentsOfCharacter, entity.parentId, entity.parentIds, entity.id, allEntities, backlinks]);

    const effectiveChildIds = useMemo(() => {
        const set = new Set<string>(entity.childOfCharacter || []);
        allEntities.forEach(e => {
            if (e.type === 'character' && e.parentId === entity.id) {
                set.add(e.id);
            }
        });
        (entity.childrenIds || []).forEach((id: string) => set.add(id));
        if (backlinks?.children) backlinks.children.forEach((id: string) => set.add(id));
        set.delete(entity.id);
        return Array.from(set);
    }, [entity.childOfCharacter, entity.childrenIds, entity.id, allEntities, backlinks]);

    const world = useWorldStore(state => state.world);
    const hideEmpty = shouldHideEmptyFields(world, entity);
    const show = (fieldKey: string) => isFieldVisible(world, 'character', fieldKey);
    const genre = getActiveGenreTemplate(world, entity);

    const hasTypology =
        show('typology') && hasAnyContent(entity.mbti, entity.enneagram, entity.socionics, entity.temperament, entity.zodiac);

    const vitalsCustomAttrs = getAttributesForCategory(entity, world, 'vitals');
    const psychologyCustomAttrs = getAttributesForCategory(entity, world, 'psychology');
    const inventoryCustomAttrs = getAttributesForCategory(entity, world, 'inventory');
    const interpersonalCustomAttrs = getAttributesForCategory(entity, world, 'interpersonal');
    const affiliationsCustomAttrs = getAttributesForCategory(entity, world, 'affiliations');

    const hasVitals =
        (show('titles') && !isFieldValueEmpty(entity.titles)) ||
        (show('ethnicity') && !isFieldValueEmpty(entity.ethnicity)) ||
        (show('bloodType') && !isFieldValueEmpty(entity.bloodType)) ||
        (show('origin') && (!isFieldValueEmpty(entity.pairedOriginLocationNew) || Boolean((entity as any).placeOfOrigin))) ||
        (show('residence') && (!isFieldValueEmpty(entity.pairedCurrentLocationNew) || Boolean((entity as any).placeOfResidence))) ||
        (show('birthDate') && !isFieldValueEmpty(entity.birthDate)) ||
        (show('demise') && isDeceased && (!isFieldValueEmpty(entity.deathDate || (entity as any).dateOfDeath) || !isFieldValueEmpty(entity.pairedDemiseLocationNew))) ||
        hasTypology ||
        vitalsCustomAttrs.length > 0;

    return (
        <div className="space-y-6">
            {hasVitals && (
            <ViewerSectionCard id="section-vitals" title="Vital Records">
                {isRoyal ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-10 gap-y-2.5 py-1 font-serif min-w-0">
                        {show('titles') && !isFieldValueEmpty(entity.titles) && (
                            <div className="flex items-baseline gap-2.5 border-b border-[#c8a96e]/20 pb-1.5 md:col-span-2">
                                <span className="font-bold text-[#2b1810] text-sm shrink-0">Titles:</span>
                                <span className="text-[#3d271d] text-sm font-medium min-w-0 break-words">{entity.titles}</span>
                            </div>
                        )}
                        {show('ethnicity') && !isFieldValueEmpty(entity.ethnicity) && (
                            <div className="flex items-baseline gap-2.5 border-b border-[#c8a96e]/20 pb-1.5">
                                <span className="font-bold text-[#2b1810] text-sm shrink-0">Ethnicity:</span>
                                <span className="text-[#3d271d] text-sm font-medium min-w-0 break-words">{entity.ethnicity}</span>
                            </div>
                        )}
                        {show('bloodType') && !isFieldValueEmpty(entity.bloodType) && (
                            <div className="flex items-baseline gap-2.5 border-b border-[#c8a96e]/20 pb-1.5">
                                <span className="font-bold text-[#2b1810] text-sm shrink-0">Blood Type:</span>
                                <span className="text-[#3d271d] text-sm font-medium min-w-0 break-words">{entity.bloodType}</span>
                            </div>
                        )}
                        {show('origin') && (!isFieldValueEmpty(entity.pairedOriginLocationNew) || Boolean((entity as any).placeOfOrigin)) && (
                            <div className="flex items-baseline gap-2.5 border-b border-[#c8a96e]/20 pb-1.5">
                                <span className="font-bold text-[#2b1810] text-sm shrink-0">Origin:</span>
                                {renderEntityLinks(entity.pairedOriginLocationNew, (entity as any).placeOfOrigin)}
                            </div>
                        )}
                        {show('residence') && (!isFieldValueEmpty(entity.pairedCurrentLocationNew) || Boolean((entity as any).placeOfResidence)) && (
                            <div className="flex items-baseline gap-2.5 border-b border-[#c8a96e]/20 pb-1.5">
                                <span className="font-bold text-[#2b1810] text-sm shrink-0">Residence:</span>
                                {renderEntityLinks(entity.pairedCurrentLocationNew, (entity as any).placeOfResidence)}
                            </div>
                        )}
                        {show('birthDate') && !isFieldValueEmpty(entity.birthDate) && (
                            <div className="flex items-baseline gap-2.5 border-b border-[#c8a96e]/20 pb-1.5">
                                <span className="font-bold text-[#2b1810] text-sm shrink-0">Birth:</span>
                                <span className="text-[#3d271d] text-sm font-medium min-w-0 break-words">{entity.birthDate}</span>
                            </div>
                        )}
                        {show('demise') && isDeceased && (
                            <>
                                {!isFieldValueEmpty(entity.deathDate || (entity as any).dateOfDeath) && (
                                    <div className="flex items-baseline gap-2.5 border-b border-[#c8a96e]/20 pb-1.5">
                                        <span className="font-bold text-[#2b1810] text-sm shrink-0">Death:</span>
                                        <span className="text-[#3d271d] text-sm font-medium min-w-0 break-words">{entity.deathDate || (entity as any).dateOfDeath}</span>
                                    </div>
                                )}
                                {!isFieldValueEmpty(entity.pairedDemiseLocationNew) && (
                                    <div className="flex items-baseline gap-2.5 border-b border-[#c8a96e]/20 pb-1.5">
                                        <span className="font-bold text-[#2b1810] text-sm shrink-0">Place of Demise:</span>
                                        {renderEntityLinks(entity.pairedDemiseLocationNew)}
                                    </div>
                                )}
                            </>
                        )}
                        {hasTypology && (
                            <div className="md:col-span-2 mt-2 pt-3 border-t border-[#c8a96e]/35">
                                <div className="text-xs font-serif font-bold uppercase tracking-wider text-[#70121e] mb-2.5">
                                    Personality &amp; Typology
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
                                    {[
                                        { label: 'MBTI', val: entity.mbti },
                                        { label: 'Enneagram', val: entity.enneagram },
                                        { label: 'Socionics', val: entity.socionics },
                                        { label: 'Temperament', val: entity.temperament },
                                        { label: 'Zodiac', val: entity.zodiac },
                                    ].filter(f => !isFieldValueEmpty(f.val)).map(f => (
                                        <div key={f.label} className="flex items-baseline gap-2.5 border-b border-[#c8a96e]/20 pb-1.5">
                                            <span className="font-bold text-[#2b1810] text-sm shrink-0">{f.label}:</span>
                                            <span className="text-[#3d271d] text-sm font-medium min-w-0 break-words">{f.val}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
                        {show('titles') && !isFieldValueEmpty(entity.titles) && <FieldRow label="Titles" value={entity.titles} fullWidth />}
                        {show('ethnicity') && !isFieldValueEmpty(entity.ethnicity) && <FieldRow label="Ethnicity" value={entity.ethnicity} />}
                        {show('bloodType') && !isFieldValueEmpty(entity.bloodType) && <FieldRow label="Blood Type" value={entity.bloodType} />}
                        {show('birthDate') && !isFieldValueEmpty(entity.birthDate) && <FieldRow label="Birth" value={entity.birthDate} />}
                        {show('demise') && !isFieldValueEmpty(entity.deathDate) && <FieldRow label="Death" value={entity.deathDate} />}
                        {hasTypology && (
                            <div className="col-span-full mt-2 pt-3 border-t border-current/10">
                                <div className="text-xs font-bold uppercase tracking-wider opacity-70 mb-2.5">
                                    Personality &amp; Typology
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
                                    {!isFieldValueEmpty(entity.mbti) && <FieldRow label="MBTI" value={entity.mbti} />}
                                    {!isFieldValueEmpty(entity.enneagram) && <FieldRow label="Enneagram" value={entity.enneagram} />}
                                    {!isFieldValueEmpty(entity.socionics) && <FieldRow label="Socionics" value={entity.socionics} />}
                                    {!isFieldValueEmpty(entity.temperament) && <FieldRow label="Temperament" value={entity.temperament} />}
                                    {!isFieldValueEmpty(entity.zodiac) && <FieldRow label="Zodiac" value={entity.zodiac} />}
                                </div>
                            </div>
                        )}
                        {( (show('residence') && !isFieldValueEmpty(entity.pairedCurrentLocationNew)) || (show('origin') && !isFieldValueEmpty(entity.pairedOriginLocationNew)) || (show('demise') && !isFieldValueEmpty(entity.pairedDemiseLocationNew)) ) && (
                        <div className="col-span-full mt-2 space-y-3 border-t border-current/10 pt-3">
                            {show('residence') && !isFieldValueEmpty(entity.pairedCurrentLocationNew) && (
                                <LinksDisplay label="Place of Residence" ids={entity.pairedCurrentLocationNew || []} all={allEntities} onNav={onNavigate} />
                            )}
                            {show('origin') && !isFieldValueEmpty(entity.pairedOriginLocationNew) && (
                                <LinksDisplay label="Place of Origin" ids={entity.pairedOriginLocationNew || []} all={allEntities} onNav={onNavigate} />
                            )}
                            {show('demise') && !isFieldValueEmpty(entity.pairedDemiseLocationNew) && (
                                <LinksDisplay label="Place of Demise" ids={entity.pairedDemiseLocationNew || []} all={allEntities} onNav={onNavigate} />
                            )}
                        </div>
                        )}
                    </div>
                )}
                {vitalsCustomAttrs.length > 0 && (
                    <div className={`mt-3 pt-3 border-t ${isRoyal ? 'border-[#c8a96e]/30' : 'border-current/10'}`}>
                        <CustomAttributeGrid
                            entries={vitalsCustomAttrs}
                            entity={entity}
                            world={world}
                            allEntities={allEntities}
                            onNavigate={onNavigate}
                        />
                    </div>
                )}
                {inventoryCustomAttrs.length > 0 && (
                    <div className={`mt-4 pt-4 border-t ${isRoyal ? 'border-[#c8a96e]/30' : 'border-current/10'}`}>
                        <CustomAttributeGrid
                            entries={inventoryCustomAttrs}
                            entity={entity}
                            world={world}
                            allEntities={allEntities}
                            onNavigate={onNavigate}
                        />
                    </div>
                )}
            </ViewerSectionCard>
            )}


            {(() => {
                const parseItems = (raw: string) => {
                    // Try JSON array first
                    try {
                        const parsed = JSON.parse(raw);
                        if (Array.isArray(parsed) && parsed.length > 0) {
                            const items = parsed.flatMap((item: any) => {
                                const name: string = typeof item === 'string' ? item : (item.name || item.title || '');
                                const note: string | null = typeof item === 'object' ? (item.note || null) : null;
                                // If the name itself is a comma-separated list (old format stored as single item), re-split it
                                if (!note && name.includes(',') && name.split(',').length > 2) {
                                    return name.split(',').map(s => ({ name: s.trim().replace(/^[•\-\*]\s*/, '').replace(/\.$/, ''), note: null })).filter(i => i.name);
                                }
                                return [{ name: name.trim(), note }];
                            }).filter(i => i.name.trim());
                            if (items.length > 0) return items;
                        }
                    } catch {
                        // Fall back to plain-text splitting on newlines, semicolons, or commas
                    }
                    const parts = raw.includes('\n')
                        ? raw.split('\n')
                        : raw.includes(';')
                            ? raw.split(';')
                            : raw.split(',');
                    return parts
                        .map(s => s.trim().replace(/^[•\-\*]\s*/, '').replace(/\.$/, ''))
                        .filter(Boolean)
                        .map(line => {
                            const split = line.split(/:\s*(.+)/);
                            return { name: split[0]?.trim() || line, note: split[1]?.trim() || null };
                        });
                };

                const renderBullets = (raw: string) => {
                    const list = parseItems(raw);
                    if (list.length === 0) return null;
                    return (
                        <ul className="space-y-2">
                            {list.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-base font-serif leading-relaxed">
                                    <span className={`${isRoyal ? 'text-[#70121e]' : 'text-amber-500'} select-none shrink-0 font-bold`}>•</span>
                                    <div className="flex-1 min-w-0 break-words">
                                        <span>{item.name}</span>
                                        {item.note && (
                                            <span className={`italic text-sm ml-2 ${isRoyal ? 'text-[#5c2a12]/85' : 'opacity-75'}`}>
                                                — {item.note}
                                            </span>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    );
                };

                return (
                    <>
                        {show('personalityTraits') && entity.personalityTraits && (!hideEmpty || !isFieldValueEmpty(entity.personalityTraits)) && (
                            <ViewerSectionCard id="section-traits" title="Traits & Characteristics">
                                {renderBullets(entity.personalityTraits)}
                            </ViewerSectionCard>
                        )}

                        {show('traits') && entity.traits && (!hideEmpty || !isFieldValueEmpty(entity.traits)) && (
                            <ViewerSectionCard id="section-features" title="Unique / Unusual Features">
                                {renderBullets(entity.traits)}
                            </ViewerSectionCard>
                        )}

                        {( (show('motivations') && hasAnyContent(entity.motivations, entity.flawsAndFears, entity.mannerisms)) || psychologyCustomAttrs.length > 0 ) && (
                            <ViewerSectionCard id="section-psychology" title="Motivations, Flaws & Mannerisms">
                                {show('motivations') && hasAnyContent(entity.motivations, entity.flawsAndFears, entity.mannerisms) && (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {hasAnyContent(entity.motivations) && (
                                        <div>
                                            <h4 className={`text-xs font-black uppercase tracking-wider mb-2 ${isRoyal ? 'text-[#70121e]' : 'text-amber-500'}`}>Motivations & Goals</h4>
                                            <BulletListDisplay raw={entity.motivations} />
                                        </div>
                                    )}
                                    {hasAnyContent(entity.flawsAndFears) && (
                                        <div>
                                            <h4 className={`text-xs font-black uppercase tracking-wider mb-2 ${isRoyal ? 'text-[#70121e]' : 'text-amber-500'}`}>Flaws & Fears</h4>
                                            <BulletListDisplay raw={entity.flawsAndFears} />
                                        </div>
                                    )}
                                    {hasAnyContent(entity.mannerisms) && (
                                        <div>
                                            <h4 className={`text-xs font-black uppercase tracking-wider mb-2 ${isRoyal ? 'text-[#70121e]' : 'text-amber-500'}`}>Mannerisms & Habits</h4>
                                            <BulletListDisplay raw={entity.mannerisms} />
                                        </div>
                                    )}
                                </div>
                                )}
                                {psychologyCustomAttrs.length > 0 && (
                                    <div className={show('motivations') && hasAnyContent(entity.motivations, entity.flawsAndFears, entity.mannerisms) ? `mt-4 pt-4 border-t ${isRoyal ? 'border-[#c8a96e]/30' : 'border-current/10'}` : ''}>
                                        <CustomAttributeGrid
                                            entries={psychologyCustomAttrs}
                                            entity={entity}
                                            world={world}
                                            allEntities={allEntities}
                                            onNavigate={onNavigate}
                                        />
                                    </div>
                                )}
                            </ViewerSectionCard>
                        )}
                    </>
                );
            })()}
            
            {(() => {
                // Only render the Inventory card if at least one field has content
                const hasTextItems = (show('possessedItems') && hasAnyContent(entity.possessedItems)) ||
                    (show('possessedCurrencies') && hasAnyContent(entity.possessedCurrencies)) ||
                    (show('knownSkills') && hasAnyContent(entity.knownSkills)) ||
                    (show('knownMagic') && hasAnyContent(entity.knownSpells, entity.knownMagic)) ||
                    (show('knownTech') && hasAnyContent(entity.knownTech)) ||
                    (show('knownLanguage') && hasAnyContent(entity.knownLanguage));
                const hasAnyResolved = (ids: string[] | undefined) =>
                    Boolean(ids && ids.some(id => allEntities.some(e => e.id === id)));
                const hasLinks = hasAnyResolved(entity.pairedConnectedItems) ||
                    hasAnyResolved(entity.pairedResources) ||
                    hasAnyResolved(entity.pairedSkills) ||
                    (show('knownLanguage') && hasAnyResolved(entity.pairedLanguage)) ||
                    (show('knownMagic') && hasAnyResolved(entity.pairedMagic)) ||
                    (show('knownTech') && hasAnyResolved(entity.pairedTech)) ||
                    (show('conditions') && (
                        hasAnyResolved(entity.pairedConditionsPositive) ||
                        hasAnyResolved(entity.pairedConditionsNegative) ||
                        hasAnyResolved(entity.pairedConditionsOther)
                    ));
                if (!hasTextItems && !hasLinks && inventoryCustomAttrs.length === 0) return null;
                return (
            <ViewerSectionCard id="section-inventory" title="Inventory & Conditions">
                {isRoyal ? (
                    <div className="space-y-4 font-serif">
                        {hasTextItems && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-8 gap-y-4 py-1 min-w-0">
                            {show('possessedItems') && hasAnyContent(entity.possessedItems) && (
                                <div className="border-b border-[#c8a96e]/30 pb-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#70121e] block mb-1">{getGenreFieldLabel(genre, 'possessedItems', 'Equipment / Items')}</span>
                                    <BulletListDisplay raw={entity.possessedItems} />
                                </div>
                            )}
                            {show('possessedCurrencies') && hasAnyContent(entity.possessedCurrencies) && (
                                <div className="border-b border-[#c8a96e]/30 pb-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#70121e] block mb-1">{getGenreFieldLabel(genre, 'possessedCurrencies', 'Wealth / Currencies')}</span>
                                    <BulletListDisplay raw={entity.possessedCurrencies} />
                                </div>
                            )}
                            {show('knownSkills') && hasAnyContent(entity.knownSkills) && (
                                <div className="border-b border-[#c8a96e]/30 pb-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#70121e] block mb-1">Known Skills & Abilities</span>
                                    <BulletListDisplay raw={entity.knownSkills} />
                                </div>
                            )}
                            {show('knownMagic') && hasAnyContent(entity.knownSpells) && (
                                <div className="border-b border-[#c8a96e]/30 pb-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#70121e] block mb-1">{getGenreFieldLabel(genre, 'knownMagic', 'Known Spells')}</span>
                                    <BulletListDisplay raw={entity.knownSpells} />
                                </div>
                            )}
                            {show('knownMagic') && hasAnyContent(entity.knownMagic) && (
                                <div className="border-b border-[#c8a96e]/30 pb-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#70121e] block mb-1">Magical Teachings</span>
                                    <BulletListDisplay raw={entity.knownMagic} />
                                </div>
                            )}
                            {show('knownTech') && hasAnyContent(entity.knownTech) && (
                                <div className="border-b border-[#c8a96e]/30 pb-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#70121e] block mb-1">{getGenreFieldLabel(genre, 'knownTech', 'Technologies / Cyberware')}</span>
                                    <BulletListDisplay raw={entity.knownTech} />
                                </div>
                            )}
                            {show('knownLanguage') && hasAnyContent(entity.knownLanguage) && (
                                <div className="border-b border-[#c8a96e]/30 pb-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#70121e] block mb-1">Languages</span>
                                    <span className="text-sm text-[#3d271d]">{entity.knownLanguage}</span>
                                </div>
                            )}
                        </div>
                        )}
                        {hasLinks && (
                        <div className={`space-y-3 ${hasTextItems ? 'border-t border-[#c8a96e]/30 pt-4' : ''}`}>
                            {(entity.pairedConnectedItems || []).length > 0 && (
                                <LinksDisplay label="Connected Items" ids={entity.pairedConnectedItems || []} all={allEntities} onNav={onNavigate} />
                            )}
                            {(entity.pairedResources || []).length > 0 && (
                                <LinksDisplay label="Connected Wealth/Resources" ids={entity.pairedResources || []} all={allEntities} onNav={onNavigate} />
                            )}
                            {(entity.pairedSkills || []).length > 0 && (
                                <LinksDisplay label="Connected Skills" ids={entity.pairedSkills || []} all={allEntities} onNav={onNavigate} />
                            )}
                            {show('knownLanguage') && (entity.pairedLanguage || []).length > 0 && (
                                <LinksDisplay label="Connected Languages" ids={entity.pairedLanguage || []} all={allEntities} onNav={onNavigate} />
                            )}
                            {show('knownMagic') && (entity.pairedMagic || []).length > 0 && (
                                <LinksDisplay label={getGenreFieldLabel(genre, 'knownMagic', 'Schools of Magic / Teachings')} ids={entity.pairedMagic || []} all={allEntities} onNav={onNavigate} />
                            )}
                            {show('knownTech') && (entity.pairedTech || []).length > 0 && (
                                <LinksDisplay label={getGenreFieldLabel(genre, 'knownTech', 'Sciences & Technologies')} ids={entity.pairedTech || []} all={allEntities} onNav={onNavigate} />
                            )}
                            {show('conditions') && (entity.pairedConditionsPositive || []).length > 0 && (
                                <LinksDisplay label="Affected by Boons" ids={entity.pairedConditionsPositive || []} all={allEntities} onNav={onNavigate} />
                            )}
                            {show('conditions') && (entity.pairedConditionsNegative || []).length > 0 && (
                                <LinksDisplay label="Affected by Afflictions" ids={entity.pairedConditionsNegative || []} all={allEntities} onNav={onNavigate} />
                            )}
                            {show('conditions') && (entity.pairedConditionsOther || []).length > 0 && (
                                <LinksDisplay label="Affected by Other conditions" ids={entity.pairedConditionsOther || []} all={allEntities} onNav={onNavigate} />
                            )}
                        </div>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                        {(!hideEmpty || !isFieldValueEmpty(entity.statsList)) && <FieldRow label="Stats/Attributes (Legacy Text)" value={entity.statsList} />}
                        {show('possessedItems') && hasAnyContent(entity.possessedItems) && (
                            <div>
                                <span className="text-xs font-black uppercase tracking-wider opacity-70 block mb-1">{getGenreFieldLabel(genre, 'possessedItems', 'Equipment/Owned Items')}</span>
                                <BulletListDisplay raw={entity.possessedItems} />
                            </div>
                        )}
                        {show('possessedCurrencies') && hasAnyContent(entity.possessedCurrencies) && (
                            <div>
                                <span className="text-xs font-black uppercase tracking-wider opacity-70 block mb-1">{getGenreFieldLabel(genre, 'possessedCurrencies', 'Wealth/Owned Currencies')}</span>
                                <BulletListDisplay raw={entity.possessedCurrencies} />
                            </div>
                        )}
                        {show('knownSkills') && hasAnyContent(entity.knownSkills) && (
                            <div>
                                <span className="text-xs font-black uppercase tracking-wider opacity-70 block mb-1">Known Skills/Abilities</span>
                                <BulletListDisplay raw={entity.knownSkills} />
                            </div>
                        )}
                        {show('knownMagic') && hasAnyContent(entity.knownSpells) && (
                            <div>
                                <span className="text-xs font-black uppercase tracking-wider opacity-70 block mb-1">{getGenreFieldLabel(genre, 'knownMagic', 'Known Spells')}</span>
                                <BulletListDisplay raw={entity.knownSpells} />
                            </div>
                        )}
                        {show('knownLanguage') && (!hideEmpty || !isFieldValueEmpty(entity.knownLanguage)) && <FieldRow label="Known Languages" value={entity.knownLanguage} />}
                        {show('knownMagic') && hasAnyContent(entity.knownMagic) && (
                            <div>
                                <span className="text-xs font-black uppercase tracking-wider opacity-70 block mb-1">{getGenreFieldLabel(genre, 'knownMagic', 'Known Magical Teachings')}</span>
                                <BulletListDisplay raw={entity.knownMagic} />
                            </div>
                        )}
                        {show('knownTech') && hasAnyContent(entity.knownTech) && (
                            <div>
                                <span className="text-xs font-black uppercase tracking-wider opacity-70 block mb-1">{getGenreFieldLabel(genre, 'knownTech', 'Known Technologies')}</span>
                                <BulletListDisplay raw={entity.knownTech} />
                            </div>
                        )}
                        
                        <div className="col-span-full mt-2 space-y-3 border-t border-current/10 pt-3">
                            {(!hideEmpty || !isFieldValueEmpty(entity.pairedConnectedItems)) && <LinksDisplay label="Connected Items" ids={entity.pairedConnectedItems || []} all={allEntities} onNav={onNavigate} />}
                            {(!hideEmpty || !isFieldValueEmpty(entity.pairedResources)) && <LinksDisplay label="Connected Wealth/Resources" ids={entity.pairedResources || []} all={allEntities} onNav={onNavigate} />}
                            {(!hideEmpty || !isFieldValueEmpty(entity.pairedSkills)) && <LinksDisplay label="Connected Skills" ids={entity.pairedSkills || []} all={allEntities} onNav={onNavigate} />}
                            {show('knownLanguage') && (!hideEmpty || !isFieldValueEmpty(entity.pairedLanguage)) && <LinksDisplay label="Connected Languages" ids={entity.pairedLanguage || []} all={allEntities} onNav={onNavigate} />}
                            {show('knownMagic') && (!hideEmpty || !isFieldValueEmpty(entity.pairedMagic)) && <LinksDisplay label={getGenreFieldLabel(genre, 'knownMagic', 'Schools of Magic / Teachings')} ids={entity.pairedMagic || []} all={allEntities} onNav={onNavigate} />}
                            {show('knownTech') && (!hideEmpty || !isFieldValueEmpty(entity.pairedTech)) && <LinksDisplay label={getGenreFieldLabel(genre, 'knownTech', 'Sciences & Technologies')} ids={entity.pairedTech || []} all={allEntities} onNav={onNavigate} />}
                            {show('conditions') && (!hideEmpty || !isFieldValueEmpty(entity.pairedConditionsPositive)) && <LinksDisplay label="Affected by Boons" ids={entity.pairedConditionsPositive || []} all={allEntities} onNav={onNavigate} />}
                            {show('conditions') && (!hideEmpty || !isFieldValueEmpty(entity.pairedConditionsNegative)) && <LinksDisplay label="Affected by Afflictions" ids={entity.pairedConditionsNegative || []} all={allEntities} onNav={onNavigate} />}
                            {show('conditions') && (!hideEmpty || !isFieldValueEmpty(entity.pairedConditionsOther)) && <LinksDisplay label="Affected by Other conditions" ids={entity.pairedConditionsOther || []} all={allEntities} onNav={onNavigate} />}
                        </div>
                    </div>
                )}
                {inventoryCustomAttrs.length > 0 && (
                    <div className={`mt-4 pt-4 border-t ${isRoyal ? 'border-[#c8a96e]/30' : 'border-current/10'}`}>
                        <CustomAttributeGrid
                            entries={inventoryCustomAttrs}
                            entity={entity}
                            world={world}
                            allEntities={allEntities}
                            onNavigate={onNavigate}
                        />
                    </div>
                )}
            </ViewerSectionCard>
                );
            })()}

            {(() => {
                const relatives = [...new Set([...(entity.relativesOfCharacter || []), ...(backlinks?.relatives || [])])];
                const friends = [...new Set([...(entity.allyResCharacter || []), ...(backlinks?.friends || [])])];
                const enemies = [...new Set([...(entity.enemydResCharacter || []), ...(backlinks?.enemies || [])])];
                const complicated = [...new Set([...(entity.complicatedResCharacter || []), ...(backlinks?.complicated || [])])];
                const hasInterpersonal = [effectiveParentIds, effectiveChildIds, relatives, friends, enemies, complicated]
                    .some(arr => arr.some(id => allEntities.some(e => e.id === id))) || interpersonalCustomAttrs.length > 0;
                if (!hasInterpersonal) return null;
                return (
            <ViewerSectionCard id="section-interpersonal" title="Interpersonal Web">
                <div className="space-y-3">
                    <LinksDisplay label="Parents" ids={effectiveParentIds} all={allEntities} onNav={onNavigate} fieldKey="parentsOfCharacter" allRelationalNotes={entity.relationalNotes} />
                    <LinksDisplay label="Children" ids={effectiveChildIds} all={allEntities} onNav={onNavigate} fieldKey="childOfCharacter" allRelationalNotes={entity.relationalNotes} />
                    <LinksDisplay label="Relatives" ids={relatives} all={allEntities} onNav={onNavigate} fieldKey="relativesOfCharacter" allRelationalNotes={entity.relationalNotes} />
                    <LinksDisplay label="Friends" ids={friends} all={allEntities} onNav={onNavigate} wikiStyle="tag" fieldKey="allyResCharacter" allRelationalNotes={entity.relationalNotes} />
                    <LinksDisplay label="Enemies" ids={enemies} all={allEntities} onNav={onNavigate} wikiStyle="tag" fieldKey="enemydResCharacter" allRelationalNotes={entity.relationalNotes} />
                    <LinksDisplay label="Complicated" ids={complicated} all={allEntities} onNav={onNavigate} wikiStyle="tag" fieldKey="complicatedResCharacter" allRelationalNotes={entity.relationalNotes} />
                </div>
                {interpersonalCustomAttrs.length > 0 && (
                    <div className={`mt-4 pt-4 border-t ${isRoyal ? 'border-[#c8a96e]/30' : 'border-current/10'}`}>
                        <CustomAttributeGrid
                            entries={interpersonalCustomAttrs}
                            entity={entity}
                            world={world}
                            allEntities={allEntities}
                            onNavigate={onNavigate}
                        />
                    </div>
                )}
            </ViewerSectionCard>
                );
            })()}

            {(() => {
                const polIds = [...(entity.leadingPoliticalLeaders || []), ...(entity.pairedConnectionPolGroup || []), ...(entity.pairedBelongingPolGroup || []), ...(entity.pairedAllyPolGroup || []), ...(entity.pairedEnemyPolGroup || [])];
                const orgIds = [...(entity.leadingOtherLeaders || []), ...(entity.pairedConnectionOtherGroups || []), ...(entity.pairedBelongingOtherGroups || []), ...(entity.pairedAllyOtherGroups || []), ...(entity.pairedEnemyOtherGroups || [])];
                const relIds = [...(entity.leadingReligiousLeaders || []), ...(entity.pairedConnectionRelGroup || []), ...(entity.pairedBelongingRelGroup || []), ...(entity.pairedAllyRelGroup || []), ...(entity.pairedEnemyRelGroup || [])];
                const magIds = [...(entity.leadingMagicalLeaders || []), ...(entity.pairedConnectionMagicGroup || []), ...(entity.pairedBelongingMagicGroup || []), ...(entity.pairedAllyMagicGroup || []), ...(entity.pairedEnemyMagicGroup || [])];
                const techIds = [...(entity.leadingTechLeaders || []), ...(entity.pairedConnectionTechGroup || []), ...(entity.pairedBelongingTechGroup || []), ...(entity.pairedAllyTechGroup || []), ...(entity.pairedEnemyTechGroup || [])];
                const eventIds = entity.pairedEvent || [];
                const cultureIds = entity.relatedCultures || [];
                const hasAffiliations = [polIds, orgIds, relIds, magIds, techIds, eventIds, cultureIds]
                    .some(arr => arr.some(id => allEntities.some(e => e.id === id))) || affiliationsCustomAttrs.length > 0;
                if (!hasAffiliations) return null;
                return (
            <ViewerSectionCard id="section-affiliations" title="Affiliations & Connections">
                <div className="space-y-3">
                    <LinksDisplay label="Ideologies/Political Groups" ids={polIds} all={allEntities} onNav={onNavigate} wikiStyle="tag" />
                    <LinksDisplay label="Organizations" ids={orgIds} all={allEntities} onNav={onNavigate} wikiStyle="tag" />
                    <LinksDisplay label="Teachings/Religious Groups" ids={relIds} all={allEntities} onNav={onNavigate} wikiStyle="tag" />
                    <LinksDisplay label="Magical Groups" ids={magIds} all={allEntities} onNav={onNavigate} wikiStyle="tag" />
                    <LinksDisplay label="Technological Groups" ids={techIds} all={allEntities} onNav={onNavigate} wikiStyle="tag" />
                    <LinksDisplay label="Took part in Events" ids={eventIds} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Connected Cultures/Art" ids={cultureIds} all={allEntities} onNav={onNavigate} />
                </div>
                {affiliationsCustomAttrs.length > 0 && (
                    <div className={`mt-4 pt-4 border-t ${isRoyal ? 'border-[#c8a96e]/30' : 'border-current/10'}`}>
                        <CustomAttributeGrid
                            entries={affiliationsCustomAttrs}
                            entity={entity}
                            world={world}
                            allEntities={allEntities}
                            onNavigate={onNavigate}
                        />
                    </div>
                )}
            </ViewerSectionCard>
                );
            })()}
        </div>
    );
};

