import React from 'react';
import { Condition, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { TraitListEditor } from '../TraitListEditor';
import { useTheme } from '../../../theme';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';
import { Anchor, Gem, Globe, Info, Scroll, Sparkles, Tent, Zap } from 'lucide-react';

interface Props {
    entity: Condition;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Condition>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

export const ConditionSpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'condition', key);

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${
        isRoyal ? 'text-[#451a03] font-serif font-bold' : 'text-slate-500 font-black opacity-75'
    }`;

    return (
        <>
            {show('features') && (
                <EditorGroup title="Traits & Symptoms" icon={Sparkles}>
                    <div className="col-span-12">
                        <TraitListEditor
                            label="Prominent Features & Symptoms"
                            value={entity.features || ''}
                            onChange={val => onUpdate({ ...entity, features: val })}
                            placeholder="Add symptom or feature..."
                            suggestionCategory="condition"
                            suggestions={mergeSuggestions(['Glowing Marks', 'Mana Drain', 'Heightened Senses', 'Exhaustion', 'Fever', 'Berserk State'], customSuggestions['condition'])}
                        />
                    </div>
                </EditorGroup>
            )}
            <EditorGroup title="Details" icon={Scroll}>
                {show('severityTier') && (
                    <>
                        <FormInput label="Severity Tier" value={entity.severityTier || ''} options={['Minor', 'Moderate', 'Severe', 'Lethal', 'Beneficial', 'Transformative']} onChange={(v: string) => onUpdate({ ...entity, severityTier: v })} gridSpan={4} />
                        <FormInput label="Onset & Trigger" value={entity.onsetAndTrigger || ''} placeholder="Contact, curse, mana overload, ingestion..." onChange={(v: string) => onUpdate({ ...entity, onsetAndTrigger: v })} gridSpan={4} />
                        <FormInput label="Cure / Countermeasure" value={entity.cureOrCountermeasure || ''} placeholder="Antidote, purification rite, rest, none..." onChange={(v: string) => onUpdate({ ...entity, cureOrCountermeasure: v })} gridSpan={4} />
                        <TraitListEditor
                            label="Observable Symptoms"
                            value={entity.symptoms || ''}
                            onChange={val => onUpdate({ ...entity, symptoms: val })}
                            placeholder="Add observable symptom..."
                            gridSpan={12}
                            suggestionCategory="condition"
                            suggestions={mergeSuggestions(['Fever', 'Glowing Veins', 'Blurred Vision', 'Mana Exhaustion', 'Heightened Reflexes'], customSuggestions['condition'])}
                        />
                    </>
                )}
                <FormInput label="Duration" value={entity.duration || ''} onChange={(v: string) => onUpdate({ ...entity, duration: v })} />
                <FormInput label="Ways of attaining" value={entity.meansOfAttaining || ''} onChange={(v: string) => onUpdate({ ...entity, meansOfAttaining: v })} />
                <FormInput label="Ways of removing" value={entity.meansOfRemoving || ''} onChange={(v: string) => onUpdate({ ...entity, meansOfRemoving: v })} />
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Secrets / Spoilers / DM Notes</label>
                    <MarkdownEditor
                        value={entity.spoilerNotes || ''}
                        onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="Hidden triggers, true cures, or plot twists..."
                    />
                </div>
            </EditorGroup>
            <EditorGroup title="Basic" icon={Info}>
                <FormInput label="Affliction/Boon/Condition type" value={entity.conditionType || ''} onChange={(v: string) => onUpdate({ ...entity, conditionType: v })} />
                <SmartSelect label="Connected to Myths/Legends/Stories" ids={entity.pairedMyths || []} type="myth" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedMyths: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Connections" icon={Globe}>
                <SmartSelect label="Related Boons" ids={entity.pairedConnectedConditionsPositive || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedConditionsPositive: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Related Afflictions" ids={entity.pairedConnectedConditionsNegative || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedConditionsNegative: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Related Other conditions" ids={entity.pairedConnectedConditionsOther || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedConditionsOther: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affecting Characters positively" ids={entity.pairedCharactersPositive || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedCharactersPositive: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affecting Characters negatively" ids={entity.pairedCharactersNegative || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedCharactersNegative: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affecting Characters in other ways" ids={entity.pairedCharactersOther || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedCharactersOther: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Characters" ids={entity.pairedCharactersConnected || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedCharactersConnected: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affecting Locations/Geography positively" ids={entity.pairedLocationsPositive || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedLocationsPositive: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affecting Locations/Geography negatively" ids={entity.pairedLocationsNegative || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedLocationsNegative: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affecting Locations/Geography in other ways" ids={entity.pairedLocationsOther || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedLocationsOther: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affecting Events positively" ids={entity.pairedEventsPositive || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEventsPositive: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affecting Events negatively" ids={entity.pairedEventsNegative || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEventsNegative: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affecting Events in other ways" ids={entity.pairedEventsOther || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEventsOther: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affecting Species/Races/Flora/Fauna positively" ids={entity.pairedRacesPositive || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedRacesPositive: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affecting Species/Races/Flora/Fauna negatively" ids={entity.pairedRacesNegative || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedRacesNegative: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affecting Species/Races/Flora/Fauna in other ways" ids={entity.pairedRacesOther || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedRacesOther: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Organizations/Other groups" ids={entity.pairedOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedOtherGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Stats" icon={Zap}>
                {show('statsList') && (
                    <FormInput label="Stats/Attributes modifiers" value={entity.statsListRequired || ''} onChange={(v: string) => onUpdate({ ...entity, statsListRequired: v })} />
                )}
                <SmartSelect label="Caused by positive Skills/Spells/Other" ids={entity.pairedSkillsPositive || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkillsPositive: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Caused by negative Skills/Spells/Other" ids={entity.pairedSkillsNegative || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkillsNegative: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Caused by neutral/other Skills/Spells/Other" ids={entity.pairedSkillsOther || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkillsOther: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            {show('traditions') && (
                <EditorGroup title="Traditions & Lore" icon={Tent}>
                    <div className="col-span-12 space-y-1.5">
                        <label className={labelClass}>Lore & Traditions</label>
                        <MarkdownEditor
                            value={entity.traditions || ''}
                            onChange={v => onUpdate({ ...entity, traditions: v })}
                            allEntities={allEntities}
                            minHeight="h-36"
                            placeholder="Cultural beliefs, superstitions, or lore surrounding this condition..."
                        />
                    </div>
                </EditorGroup>
            )}
            <EditorGroup title="Governance" icon={Anchor}>
                <SmartSelect label="Connected to Ideologies/Political groups" ids={entity.pairedRacesPoliticalGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedRacesPoliticalGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Teachings/Religious groups" ids={entity.pairedReligiousGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedReligiousGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Schools of Magic/Magical groups" ids={entity.pairedMagicGroups || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedMagicGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Sciences/Technological groups" ids={entity.pairedTechGroups || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedTechGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Possessions" icon={Gem}>
                <SmartSelect label="Boon caused by Items" ids={entity.pairedItemsPositive || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItemsPositive: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affliction caused by Items" ids={entity.pairedItemsNegative || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItemsNegative: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Other Condition caused by Items" ids={entity.pairedItemsOther || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItemsOther: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affecting the following Items" ids={entity.pairedItemsAfflicting || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItemsAfflicting: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Caused by positive Resources/Materials" ids={entity.pairedResourcesPositive || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedResourcesPositive: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Caused by negative Resources/Materials" ids={entity.pairedResourcesNegative || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedResourcesNegative: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Caused by neutral/other Resources/Materials" ids={entity.pairedResourcesOther || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedResourcesOther: ids })} onCreate={onCreateNew} />
            </EditorGroup>
        </>
    );
};
