import React from 'react';
import { Organization, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { useTheme } from '../../../theme';
import { Anchor, Gem, Globe, Info, Scroll, Tent, Zap, Crown } from 'lucide-react';
import { TraitListEditor } from '../TraitListEditor';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Organization;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Organization>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

export const OrganizationSpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { layoutMode, themeId } = useTheme();
    const isWiki = layoutMode === 'wiki';
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'organization', key);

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
                <FormInput label="Leading Figures (legacy)" value={entity.leaders || ""} onChange={(v: string) => onUpdate({ ...entity, leaders: v })} gridSpan={12} />
                <SmartSelect label="Succeeding Groups" ids={entity.succedingOtherGroup || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, succedingOtherGroup: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Preceding Groups" ids={entity.preceedingOtherGroup || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, preceedingOtherGroup: ids })} onCreate={onCreateNew} gridSpan={6} />

                <SmartSelect label="Headquarters" ids={entity.headquarters || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, headquarters: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Ruled Locations" ids={entity.governLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, governLocations: ids })} onCreate={onCreateNew} gridSpan={6} />

                <div className={`col-span-12 grid grid-cols-3 gap-4 p-4 rounded-xl border ${isRoyal ? 'border-[#c8a96e]/40 bg-[#fbf8ef]' : isWiki ? 'border-[#d4c8af]/40 bg-white/60' : 'border-slate-500/10 bg-black/5'}`}>
                    <h4 className="col-span-full text-[8px] font-black uppercase text-slate-500 tracking-widest mb-2 opacity-50">Diplomatic Relations</h4>
                    <SmartSelect label="Connected Politics" ids={entity.pairedConnectedPolGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedPolGroups: ids })} onCreate={onCreateNew} />
                    <SmartSelect label="Allied Politics" ids={entity.pairedAllyPolGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyPolGroups: ids })} onCreate={onCreateNew} />
                    <SmartSelect label="Enemy Politics" ids={entity.pairedEnemyPolGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyPolGroups: ids })} onCreate={onCreateNew} />

                    <SmartSelect label="Connected Religions" ids={entity.pairedConnectedReligiousGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedReligiousGroups: ids })} onCreate={onCreateNew} />
                    <SmartSelect label="Allied Religions" ids={entity.pairedAllyReligiousGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyReligiousGroups: ids })} onCreate={onCreateNew} />
                    <SmartSelect label="Enemy Religions" ids={entity.pairedEnemyReligiousGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyReligiousGroups: ids })} onCreate={onCreateNew} />
                </div>
            </EditorGroup>

            <EditorGroup title="Chronology & Scale" icon={Info}>
                <FormInput label="Date of creation" value={entity.creationTime || ""} onChange={(v: string) => onUpdate({ ...entity, creationTime: v })} gridSpan={6} />
                <FormInput label="Date of end" value={entity.endTIme || ""} onChange={(v: string) => onUpdate({ ...entity, endTIme: v })} gridSpan={6} />
                <FormInput label="Member count" value={entity.population || ""} onChange={(v: string) => onUpdate({ ...entity, population: v })} gridSpan={6} />
                <FormInput label="Type of group" value={entity.groupType || ""} onChange={(v: string) => onUpdate({ ...entity, groupType: v })} gridSpan={6} />
                <SmartSelect label="Used Languages" ids={entity.localLanguages || []} type="language" all={allEntities} onChange={(ids) => onUpdate({ ...entity, localLanguages: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Myths & Legends" ids={entity.pairedConnectedMyths || []} type="myth" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedMyths: ids })} onCreate={onCreateNew} gridSpan={6} />
            </EditorGroup>
            <EditorGroup title="Connections" icon={Globe}>
                <FormInput label="Member Name" value={entity.followerName || ""} onChange={(v: string) => onUpdate({ ...entity, followerName: v })} gridSpan={6} />
                <SmartSelect label="Common Species" ids={entity.connectedRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedRaces: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Locations" ids={entity.connectedLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedLocations: ids })} onCreate={onCreateNew} gridSpan={4} />
                <SmartSelect label="Events" ids={entity.connectedEvents || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedEvents: ids })} onCreate={onCreateNew} gridSpan={4} />
                <SmartSelect label="Notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} gridSpan={4} />

                <div className={`col-span-12 grid grid-cols-4 gap-4 p-4 rounded-xl border ${isRoyal ? 'border-[#c8a96e]/40 bg-[#fbf8ef]' : isWiki ? 'border-[#d4c8af]/40 bg-white/60' : 'border-slate-500/10 bg-black/5'}`}>
                    <h4 className="col-span-full text-[8px] font-black uppercase text-slate-500 tracking-widest mb-2 opacity-50">Prominent Figures</h4>
                    <SmartSelect label="Connected" ids={entity.pairedConnectionCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectionCharacter: ids })} onCreate={onCreateNew} />
                    <SmartSelect label="Members" ids={entity.pairedBelongingCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedBelongingCharacter: ids })} onCreate={onCreateNew} />
                    <SmartSelect label="Allies" ids={entity.pairedAllyCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyCharacter: ids })} onCreate={onCreateNew} />
                    <SmartSelect label="Enemies" ids={entity.pairedEnemyCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyCharacter: ids })} onCreate={onCreateNew} />
                </div>

                <SmartSelect label="Linked Orgs" ids={entity.pairedConnectedOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedOtherGroups: ids })} onCreate={onCreateNew} gridSpan={4} />
                <SmartSelect label="Allied Orgs" ids={entity.pairedAllyOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyOtherGroups: ids })} onCreate={onCreateNew} gridSpan={4} />
                <SmartSelect label="Enemy Orgs" ids={entity.pairedEnemyOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyOtherGroups: ids })} onCreate={onCreateNew} gridSpan={4} />

                <SmartSelect label="Occupations" ids={entity.pairedConnectedProfessions || []} type="occupation" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedProfessions: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Conditions" ids={entity.pairedConditions || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditions: ids })} onCreate={onCreateNew} gridSpan={6} />
            </EditorGroup>

            <EditorGroup title="Details & Spoilers" icon={Scroll}>
                <FormInput label="Follower count" value={entity.followers || ""} onChange={(v: string) => onUpdate({ ...entity, followers: v })} gridSpan={4} />
                <SmartSelect label="Leading Figures" ids={entity.leadingCharacters || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, leadingCharacters: ids })} onCreate={onCreateNew} gridSpan={8} />
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Secrets & Spoilers</label>
                    <MarkdownEditor
                        value={entity.spoilerNotes || ''}
                        onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="Secret agendas, hidden leaders, or faction plots..."
                    />
                </div>
            </EditorGroup>

            {(show('mottoOrCreed') || show('entryRequirements') || show('publicVsSecretAgenda') || show('hierarchyRanks') || show('coreTenets') || show('factionAssets')) && (
            <EditorGroup title="Identity, Hierarchy, Doctrine & Assets" icon={Crown}>
                {show('mottoOrCreed') && (
                    <>
                        <FormInput label="Motto / Oath / Slogan" value={entity.mottoOrCreed || ''} placeholder="Official motto, oath, or school anthem..." onChange={(v: string) => onUpdate({ ...entity, mottoOrCreed: v })} gridSpan={6} />
                        <FormInput label="Uniform, Crest & Symbols" value={entity.uniformAndSymbols || ''} placeholder="Dress code, badges, crest, colors..." onChange={(v: string) => onUpdate({ ...entity, uniformAndSymbols: v })} gridSpan={6} />
                        <FormInput label="Funding & Sustenance" value={entity.fundingAndResources || ''} placeholder="Patronage, dues, tuition, trade, tithes..." onChange={(v: string) => onUpdate({ ...entity, fundingAndResources: v })} gridSpan={6} />
                    </>
                )}
                {show('publicVsSecretAgenda') && (
                    <FormInput label="Public Face vs. Secret Agenda" value={entity.publicVsSecretAgenda || ''} placeholder="Public reputation vs. true inner objective..." onChange={(v: string) => onUpdate({ ...entity, publicVsSecretAgenda: v })} gridSpan={6} />
                )}
                {show('entryRequirements') && (
                <TraitListEditor
                    label="Entry Requirements & Initiation"
                    value={entity.entryRequirements || ''}
                    onChange={(v) => onUpdate({ ...entity, entryRequirements: v })}
                    suggestions={mergeSuggestions(['Entrance Exam', 'Sponsor Recommendation', 'Blood Oath', 'Minimum Rank', 'Apprenticeship', 'Tuition Fee'], customSuggestions['organization'])}
                    placeholder="Add membership or initiation requirement..."
                    gridSpan={12}
                    suggestionCategory="organization"
                />
                )}
                {show('hierarchyRanks') && (
                <TraitListEditor
                    label="Hierarchy & Leadership Ranks"
                    value={entity.hierarchyRanks || ''}
                    onChange={(v) => onUpdate({ ...entity, hierarchyRanks: v })}
                    suggestions={mergeSuggestions(['Grandmaster', 'High Council', 'Commander', 'Quartermaster', 'Envoy', 'Officer', 'Scribe', 'Initiate', 'Operative', 'Sentinel'], customSuggestions['organization'])}
                    placeholder="Add an internal rank or title..."
                    gridSpan={6}
                    suggestionCategory="organization"
                />
                )}
                {show('coreTenets') && (
                <TraitListEditor
                    label="Core Tenets & Doctrine"
                    value={entity.coreTenets || ''}
                    onChange={(v) => onUpdate({ ...entity, coreTenets: v })}
                    suggestions={mergeSuggestions(['Absolute Secrecy', 'Mutual Defense', 'Strict Hierarchy', 'Total Loyalty', 'Protection of the Innocent', 'Pursuit of Forbidden Lore', 'Non-Interference', 'Blood Oath', 'Code of Honor', 'Sacred Silence'], customSuggestions['organization'])}
                    placeholder="Add a core tenet, law or creed..."
                    gridSpan={6}
                    suggestionCategory="organization"
                />
                )}
                {show('factionAssets') && (
                <TraitListEditor
                    label="Faction Assets & Strongholds"
                    value={entity.factionAssets || ''}
                    onChange={(v) => onUpdate({ ...entity, factionAssets: v })}
                    suggestions={mergeSuggestions(['Grand Citadel', 'Secret Vault', 'War Fleet', 'Guildhouse', 'Hidden Archives', 'Armory', 'Smuggling Network', 'Sacred Relic', 'Trade Monopoly', 'Watchtowers'], customSuggestions['organization'])}
                    placeholder="Add a stronghold, fleet or asset..."
                    gridSpan={12}
                    suggestionCategory="organization"
                />
                )}
            </EditorGroup>
            )}

            <EditorGroup title="Possessions & Traditions" icon={Gem}>
                <SmartSelect label="Currencies" ids={entity.localCurrencies || []} type="currency" all={allEntities} onChange={(ids) => onUpdate({ ...entity, localCurrencies: ids })} onCreate={onCreateNew} gridSpan={4} />
                <SmartSelect label="Resources" ids={entity.pairedConnectedResources || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedResources: ids })} onCreate={onCreateNew} gridSpan={4} />
                <SmartSelect label="Items" ids={entity.pairedConnectedItems || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedItems: ids })} onCreate={onCreateNew} gridSpan={4} />

                <div className="col-span-12 mt-2 space-y-1.5">
                    <label className={labelClass}>Traditions & Customs</label>
                    <MarkdownEditor
                        value={entity.traditions || ''}
                        onChange={v => onUpdate({ ...entity, traditions: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="Initiation rites, organizational traditions, and customs..."
                    />
                </div>
                <SmartSelect label="Connected Cultures" ids={entity.pairedConnectedCultures || []} type="culture" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedCultures: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Connected Skills" ids={entity.pairedSkills || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkills: ids })} onCreate={onCreateNew} gridSpan={6} />
            </EditorGroup>
        </>
    );
};
