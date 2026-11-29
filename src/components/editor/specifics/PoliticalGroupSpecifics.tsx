import React from 'react';
import { PoliticalGroup, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { useTheme } from '../../../theme';
import { Anchor, Gem, Globe, Info, Scroll, Tent, Zap, Crown } from 'lucide-react';
import { TraitListEditor } from '../TraitListEditor';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: PoliticalGroup;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<PoliticalGroup>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

export const PoliticalGroupSpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { layoutMode, themeId } = useTheme();
    const isWiki = layoutMode === 'wiki';
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'political', key);

    const textareaClass = isRoyal
        ? 'w-full bg-[#fbf8ef] border border-[#c8a96e]/60 rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-inner text-[#2b1810] font-serif focus:ring-1 focus:ring-[#70121e]'
        : isWiki
            ? 'w-full bg-white border border-[#d4c8af] rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-sm'
            : 'w-full bg-slate-800/40 border border-slate-700 rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-sm';

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${isRoyal ? 'text-[#451a03] font-serif font-bold' : isWiki ? 'text-[#854d0e] font-black' : 'text-slate-500 font-black'
        }`;
    return (
        <>
            <EditorGroup title="Governance" icon={Anchor}>
                <FormInput label="Leading Figures (legacy)" value={entity.leaders || ""} onChange={(v: string) => onUpdate({ ...entity, leaders: v })} />
                <SmartSelect label="Succeeding Ideologies/Political groups" ids={entity.succedingPolGroup || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, succedingPolGroup: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Preceding Ideologies/Political groups" ids={entity.preceedingPolGroup || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, preceedingPolGroup: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Headquarters" ids={entity.headquarters || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, headquarters: ids })} onCreate={onCreateNew} />
                <FormInput label="Form of government" value={entity.formGovernment || ""} onChange={(v: string) => onUpdate({ ...entity, formGovernment: v })} />
                <SmartSelect label="Related Ideologies" ids={entity.realedTeachings || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, realedTeachings: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Ruled/Influenced Locations" ids={entity.governLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, governLocations: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Ideologies/Political groups" ids={entity.pairedConnectedPolGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedPolGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Allied Ideologies/Political groups" ids={entity.pairedAllyPolGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyPolGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Enemy Ideologies/Political groups" ids={entity.pairedEnemyPolGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyPolGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Teachings/Religious groups" ids={entity.pairedConnectedReligiousGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedReligiousGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Allied Teachings/Religious groups" ids={entity.pairedAllyReligiousGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyReligiousGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Enemy Teachings/Religious groups" ids={entity.pairedEnemyReligiousGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyReligiousGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Schools of Magic/Magical groups" ids={entity.pairedConnectedMagicalGroups || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedMagicalGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Allied Schools of Magic/Magical groups" ids={entity.pairedAllyMagicalGroups || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyMagicalGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Enemy Schools of Magic/Magical groups" ids={entity.pairedEnemyMagicalGroups || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyMagicalGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Sciences/Technological groups" ids={entity.pairedConnectedTechGroups || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedTechGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Allied Sciences/Technological groups" ids={entity.pairedAllyTechGroups || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyTechGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Enemy Sciences/Technological groups" ids={entity.pairedEnemyTechGroups || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyTechGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Basic" icon={Info}>
                <FormInput label="Date of creation" value={entity.creationTime || ""} onChange={(v: string) => onUpdate({ ...entity, creationTime: v })} />
                <FormInput label="Date of end" value={entity.endTIme || ""} onChange={(v: string) => onUpdate({ ...entity, endTIme: v })} />
                <FormInput label="Member count" value={entity.population || ""} onChange={(v: string) => onUpdate({ ...entity, population: v })} />
                <SmartSelect label="Used Languages" ids={entity.localLanguages || []} type="language" all={allEntities} onChange={(ids) => onUpdate({ ...entity, localLanguages: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Myths, legends and stories" ids={entity.pairedConnectedMyths || []} type="myth" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedMyths: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Connections" icon={Globe}>
                <FormInput label="Name for members/followers" value={entity.followerName || ""} onChange={(v: string) => onUpdate({ ...entity, followerName: v })} />
                <SmartSelect label="Common Species/Races/Flora/Fauna" ids={entity.connectedRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedRaces: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Locations" ids={entity.connectedLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedLocations: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Events" ids={entity.connectedEvents || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedEvents: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Characters" ids={entity.pairedConnectionCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectionCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Prominent Members" ids={entity.pairedBelongingCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedBelongingCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Prominent Allies" ids={entity.pairedAllyCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Prominent Enemies" ids={entity.pairedEnemyCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Organizations/Other groups" ids={entity.pairedConnectedOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedOtherGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Allied Organizations/Other groups" ids={entity.pairedAllyOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyOtherGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Enemy Organizations/Other groups" ids={entity.pairedEnemyOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyOtherGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Occupations/Classes" ids={entity.pairedConnectedProfessions || []} type="occupation" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedProfessions: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Afflictions/Boons/Conditions" ids={entity.pairedConditions || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditions: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Details" icon={Scroll}>
                <FormInput label="Follower/Subject count" value={entity.followers || ""} onChange={(v: string) => onUpdate({ ...entity, followers: v })} />
                <SmartSelect label="Leading Figures" ids={entity.leadingCharacters || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, leadingCharacters: ids })} onCreate={onCreateNew} />
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Secrets / Spoilers / DM Notes</label>
                    <MarkdownEditor
                        value={entity.spoilerNotes || ''}
                        onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="Backroom treaties, shadow councilors, or succession plots..."
                    />
                </div>
            </EditorGroup>
            {(show('mottoOrCreed') || show('entryRequirements') || show('publicVsSecretAgenda') || show('hierarchyRanks') || show('coreTenets') || show('factionAssets')) && (
            <EditorGroup title="Identity, Hierarchy, Doctrine & Assets" icon={Crown}>
                {show('mottoOrCreed') && (
                    <>
                        <FormInput label="Motto / National Creed" value={entity.mottoOrCreed || ''} placeholder="Official motto, oath, or slogan..." onChange={(v: string) => onUpdate({ ...entity, mottoOrCreed: v })} gridSpan={6} />
                        <FormInput label="Heraldry, Colors & Symbols" value={entity.uniformAndSymbols || ''} placeholder="Banner, crest, regalia, colors..." onChange={(v: string) => onUpdate({ ...entity, uniformAndSymbols: v })} gridSpan={6} />
                        <FormInput label="State Funding & Revenue" value={entity.fundingAndResources || ''} placeholder="Taxation, tariffs, tribute, royal coffers..." onChange={(v: string) => onUpdate({ ...entity, fundingAndResources: v })} gridSpan={6} />
                    </>
                )}
                {show('publicVsSecretAgenda') && (
                    <FormInput label="Public Face vs. Secret Agenda" value={entity.publicVsSecretAgenda || ''} placeholder="Official platform vs. hidden geopolitical goal..." onChange={(v: string) => onUpdate({ ...entity, publicVsSecretAgenda: v })} gridSpan={6} />
                )}
                {show('entryRequirements') && (
                <TraitListEditor
                    label="Citizenship & Entry Requirements"
                    value={entity.entryRequirements || ''}
                    onChange={(v) => onUpdate({ ...entity, entryRequirements: v })}
                    suggestions={mergeSuggestions(['Birthright', 'Noble Lineage', 'Oath of Allegiance', 'Military Service', 'Property Ownership', 'Council Vote'], customSuggestions['political'])}
                    placeholder="Add citizenship or membership requirement..."
                    gridSpan={12}
                    suggestionCategory="political"
                />
                )}
                {show('hierarchyRanks') && (
                <TraitListEditor
                    label="Hierarchy & Leadership Ranks"
                    value={entity.hierarchyRanks || ''}
                    onChange={(v) => onUpdate({ ...entity, hierarchyRanks: v })}
                    suggestions={mergeSuggestions(['Chancellor', 'Senator', 'Consul', 'Magistrate', 'Speaker', 'Party Whip', 'Minister', 'Delegate', 'Ambassador', 'Tribune'], customSuggestions['political'])}
                    placeholder="Add a political rank or title..."
                    gridSpan={6}
                    suggestionCategory="political"
                />
                )}
                {show('coreTenets') && (
                <TraitListEditor
                    label="Core Tenets & Doctrine"
                    value={entity.coreTenets || ''}
                    onChange={(v) => onUpdate({ ...entity, coreTenets: v })}
                    suggestions={mergeSuggestions(['Sovereignty', 'Egalitarianism', 'Imperial Expansion', 'Tradition & Ancestry', 'Isolationism', 'Free Commerce', 'Rule of Law', 'Radical Reform', 'Devotion to the Crown'], customSuggestions['political'])}
                    placeholder="Add a core tenet, manifesto or creed..."
                    gridSpan={6}
                    suggestionCategory="political"
                />
                )}
                {show('factionAssets') && (
                <TraitListEditor
                    label="Faction Assets & Strongholds"
                    value={entity.factionAssets || ''}
                    onChange={(v) => onUpdate({ ...entity, factionAssets: v })}
                    suggestions={mergeSuggestions(['Parliament House', 'State Treasury', 'Provincial Embassies', 'Naval Fleet', 'Fortified Palace', 'Propaganda Press', 'Trade Concessions', 'Military Garrison'], customSuggestions['political'])}
                    placeholder="Add an asset, seat of power or stronghold..."
                    gridSpan={12}
                    suggestionCategory="political"
                />
                )}
            </EditorGroup>
            )}

            <EditorGroup title="Possessions" icon={Gem}>
                <SmartSelect label="Used Currencies" ids={entity.localCurrencies || []} type="currency" all={allEntities} onChange={(ids) => onUpdate({ ...entity, localCurrencies: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Important Resources/Materials" ids={entity.pairedConnectedResources || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedResources: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Items" ids={entity.pairedConnectedItems || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedItems: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Traditions" icon={Tent}>
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Traditions & Customs</label>
                    <MarkdownEditor
                        value={entity.traditions || ''}
                        onChange={v => onUpdate({ ...entity, traditions: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="State ceremonies, oaths of office, and political traditions..."
                    />
                </div>
                <SmartSelect label="Connected to Cultures/Art" ids={entity.pairedConnectedCultures || []} type="culture" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedCultures: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Stats" icon={Zap}>
                <SmartSelect label="Connected to Skills/Spells/Other" ids={entity.pairedSkills || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkills: ids })} onCreate={onCreateNew} />
            </EditorGroup>
        </>
    );
};
