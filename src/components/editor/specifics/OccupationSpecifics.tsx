import React from 'react';
import { Occupation, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { TraitListEditor } from '../TraitListEditor';
import { useTheme } from '../../../theme';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';
import { Anchor, Gem, Globe, Info, Scroll, Sparkles, Tent, Zap } from 'lucide-react';

interface Props {
    entity: Occupation;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Occupation>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

export const OccupationSpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'occupation', key);

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${
        isRoyal ? 'text-[#451a03] font-serif font-bold' : 'text-slate-500 font-black opacity-75'
    }`;

    return (
        <>
            <EditorGroup title="Details" icon={Scroll}>
                <FormInput label="Titles & Ranks" value={entity.titles || ''} onChange={(v: string) => onUpdate({ ...entity, titles: v })} />
                {show('rankTiers') && (
                    <>
                        <FormInput label="Entry Requirements" value={entity.entryRequirements || ''} placeholder="Apprenticeship, guild exam, noble birth..." onChange={(v: string) => onUpdate({ ...entity, entryRequirements: v })} gridSpan={4} />
                        <FormInput label="Compensation & Perks" value={entity.compensationAndPerks || ''} placeholder="Stipend, tax exemption, lodging, bounties..." onChange={(v: string) => onUpdate({ ...entity, compensationAndPerks: v })} gridSpan={4} />
                        <FormInput label="Authority & Jurisdiction" value={entity.authorityAndJurisdiction || ''} placeholder="Scope of command, arrest powers, diplomatic immunity..." onChange={(v: string) => onUpdate({ ...entity, authorityAndJurisdiction: v })} gridSpan={4} />
                        <TraitListEditor
                            label="Career Rank Tiers"
                            value={entity.rankTiers || ''}
                            onChange={val => onUpdate({ ...entity, rankTiers: val })}
                            placeholder="Add rank tier (e.g. Apprentice, Journeyman, Master)..."
                            gridSpan={6}
                            suggestionCategory="occupation"
                            suggestions={mergeSuggestions(['Initiate', 'Apprentice', 'Journeyman', 'Master', 'Grandmaster'], customSuggestions['occupation'])}
                        />
                        <TraitListEditor
                            label="Daily Duties & Responsibilities"
                            value={entity.dailyDuties || ''}
                            onChange={val => onUpdate({ ...entity, dailyDuties: val })}
                            placeholder="Add typical duty or responsibility..."
                            gridSpan={6}
                            suggestionCategory="occupation"
                            suggestions={mergeSuggestions(['Patrol Borders', 'Brew Potions', 'Audit Ledgers', 'Train Recruits', 'Maintain Wards'], customSuggestions['occupation'])}
                        />
                    </>
                )}
                <SmartSelect label="Common Species/Races/Flora/Fauna" ids={entity.commonRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, commonRaces: ids })} onCreate={onCreateNew} />
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Secrets / Spoilers / DM Notes</label>
                    <MarkdownEditor
                        value={entity.spoilerNotes || ''}
                        onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="Secret guild duties, hidden perks, or plot hooks..."
                    />
                </div>
            </EditorGroup>

            {show('features') && (
                <EditorGroup title="Traits & Features" icon={Sparkles}>
                    <div className="col-span-12">
                        <TraitListEditor
                            label="Prominent Features"
                            value={entity.features || ''}
                            onChange={val => onUpdate({ ...entity, features: val })}
                            placeholder="Add hallmark or privilege of this occupation..."
                            suggestionCategory="occupation"
                            suggestions={mergeSuggestions(['Licensed Authority', 'Guild Crest', 'Uniformed', 'High Social Standing', 'Hazardous Duty'], customSuggestions['occupation'])}
                        />
                    </div>
                </EditorGroup>
            )}

            <EditorGroup title="Basic" icon={Info}>
                <FormInput label="Occupation/Class type" value={entity.professionType || ''} onChange={(v: string) => onUpdate({ ...entity, professionType: v })} />
                <SmartSelect label="Connected to Myths/Legends/Stories" ids={entity.pairedMyths || []} type="myth" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedMyths: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Languages" ids={entity.localLanguages || []} type="language" all={allEntities} onChange={(ids) => onUpdate({ ...entity, localLanguages: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            <EditorGroup title="Connections" icon={Globe}>
                <SmartSelect label="Related Occupations/Classes" ids={entity.relatedProfessions || []} type="occupation" all={allEntities} onChange={(ids) => onUpdate({ ...entity, relatedProfessions: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Characters of the Occupation/Class" ids={entity.pairedCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Locations/Geography" ids={entity.connectedLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedLocations: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Organizations/Other groups" ids={entity.pairedConnectedOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedOtherGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            <EditorGroup title="Traditions" icon={Tent}>
                <SmartSelect label="Connected to Cultures/Art" ids={entity.relatedCultures || []} type="culture" all={allEntities} onChange={(ids) => onUpdate({ ...entity, relatedCultures: ids })} onCreate={onCreateNew} />
                {show('traditions') && (
                    <div className="col-span-12 space-y-1.5">
                        <label className={labelClass}>Traditions & Customs</label>
                        <MarkdownEditor
                            value={entity.traditions || ''}
                            onChange={v => onUpdate({ ...entity, traditions: v })}
                            allEntities={allEntities}
                            minHeight="h-36"
                            placeholder="Oaths, initiation rites, and guild customs..."
                        />
                    </div>
                )}
            </EditorGroup>

            <EditorGroup title="Stats" icon={Zap}>
                <FormInput label="Commonly used Skills/Spells/Other" value={entity.pairedUsedSkills || ''} onChange={(v: string) => onUpdate({ ...entity, pairedUsedSkills: v })} />
                {show('statsList') && (
                    <FormInput label="Stats/Attributes" value={entity.statsList || ''} onChange={(v: string) => onUpdate({ ...entity, statsList: v })} />
                )}
                <SmartSelect label="Connected to Skills/Spells/Other" ids={entity.pairedConnectedSkills || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedSkills: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            <EditorGroup title="Possessions" icon={Gem}>
                <FormInput label="Commonly used Items" value={entity.pairedUsedItems || ''} onChange={(v: string) => onUpdate({ ...entity, pairedUsedItems: v })} />
                <SmartSelect label="Used Resources/Materials" ids={entity.usedResources || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, usedResources: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Produced Resources/Materials" ids={entity.producedResources || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, producedResources: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Items" ids={entity.pairedConnectedItems || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedItems: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            <EditorGroup title="Governance" icon={Anchor}>
                <SmartSelect label="Connected to Ideologies/Political groups" ids={entity.pairedConnectedPolGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedPolGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Teachings/Religious groups" ids={entity.pairedConnectedReligiousGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedReligiousGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Schools of Magic/Magical groups" ids={entity.pairedConnectedMagicGroups || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedMagicGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Sciences/Technological groups" ids={entity.pairedConnectedTechGroups || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedTechGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>
        </>
    );
};
