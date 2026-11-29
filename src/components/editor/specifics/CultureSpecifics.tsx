import React from 'react';
import { Culture, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { TraitListEditor } from '../TraitListEditor';
import { useTheme } from '../../../theme';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';
import { Anchor, Gem, Globe, Info, Scroll, Sparkles, Tent, Zap } from 'lucide-react';

interface Props {
    entity: Culture;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Culture>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

export const CultureSpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'culture', key);

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${
        isRoyal ? 'text-[#451a03] font-serif font-bold' : 'text-slate-500 font-black opacity-75'
    }`;

    return (
        <>
            <EditorGroup title="Traditions" icon={Tent}>
                <SmartSelect label="Succeeding Cultures/Art" ids={entity.succedingCultures || []} type="culture" all={allEntities} onChange={(ids) => onUpdate({ ...entity, succedingCultures: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Preceding Cultures/Art" ids={entity.preceedingCultures || []} type="culture" all={allEntities} onChange={(ids) => onUpdate({ ...entity, preceedingCultures: ids })} onCreate={onCreateNew} />
                {show('traditions') && (
                    <div className="col-span-12 space-y-1.5">
                        <label className={labelClass}>Traditions & Customs</label>
                        <MarkdownEditor
                            value={entity.traditions || ''}
                            onChange={v => onUpdate({ ...entity, traditions: v })}
                            allEntities={allEntities}
                            minHeight="h-36"
                            placeholder="Cultural traditions, festivals, etiquette, and art forms..."
                        />
                    </div>
                )}
            </EditorGroup>

            <EditorGroup title="Basic" icon={Info}>
                <FormInput label="Date of creation" value={entity.creationTime || ''} onChange={(v: string) => onUpdate({ ...entity, creationTime: v })} />
                <FormInput label="Date of end" value={entity.endTIme || ''} onChange={(v: string) => onUpdate({ ...entity, endTIme: v })} />
                <FormInput label="Estimated population" value={entity.population || ''} onChange={(v: string) => onUpdate({ ...entity, population: v })} />
                <FormInput label="Type" value={entity.typeCulture || ''} onChange={(v: string) => onUpdate({ ...entity, typeCulture: v })} />
                <SmartSelect label="Connected to Myths, legends and stories" ids={entity.pairedOtherMyths || []} type="myth" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedOtherMyths: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            {show('valuesAndTaboos') && (
                <EditorGroup title="Values, Fashion, Cuisine & Architecture" icon={Sparkles}>
                    <TraitListEditor
                        label="Core Values & Taboos"
                        value={entity.valuesAndTaboos || ''}
                        onChange={val => onUpdate({ ...entity, valuesAndTaboos: val })}
                        placeholder="Add value, honor code, or strict taboo..."
                        gridSpan={6}
                        suggestionCategory="culture"
                        suggestions={mergeSuggestions(['Hospitality Sacred', 'Oathbound Honor', 'Ancestor Reverence', 'Taboo Against Necromancy', 'Meritocratic Ambition'], customSuggestions['culture'])}
                    />
                    <TraitListEditor
                        label="Cuisine & Festivals"
                        value={entity.cuisineAndFestivals || ''}
                        onChange={val => onUpdate({ ...entity, cuisineAndFestivals: val })}
                        placeholder="Add signature dish, drink, or holiday..."
                        gridSpan={6}
                        suggestionCategory="culture"
                        suggestions={mergeSuggestions(['Spiced Wyvern Roast', 'Solstice Lantern Festival', 'Harvest Feast', 'Moonwine', 'Founding Day'], customSuggestions['culture'])}
                    />
                    <FormInput label="Fashion & Attire" value={entity.fashionAndAttire || ''} placeholder="Silk robes, clan tartans, brass goggles, rank badges..." onChange={(v: string) => onUpdate({ ...entity, fashionAndAttire: v })} gridSpan={6} />
                    <FormInput label="Architecture Style" value={entity.architectureStyle || ''} placeholder="Gothic spires, timber longhouses, basalt domes..." onChange={(v: string) => onUpdate({ ...entity, architectureStyle: v })} gridSpan={6} />
                    <FormInput label="Naming Conventions" value={entity.namingConventions || ''} placeholder="Patronymics, clan-first, earned epithets..." onChange={(v: string) => onUpdate({ ...entity, namingConventions: v })} gridSpan={6} />
                    <FormInput label="Rites of Passage" value={entity.ritesOfPassage || ''} placeholder="Coming-of-age trial, marriage vows, funerary pyre..." onChange={(v: string) => onUpdate({ ...entity, ritesOfPassage: v })} gridSpan={6} />
                </EditorGroup>
            )}

            {show('traits') && (
                <EditorGroup title="Traits" icon={Sparkles}>
                    <div className="col-span-12">
                        <TraitListEditor
                            label="Unique / Defining Features"
                            value={entity.traits || ''}
                            onChange={val => onUpdate({ ...entity, traits: val })}
                            placeholder="Add cultural hallmark (e.g. Honor Duels)..."
                            suggestionCategory="culture"
                            suggestions={mergeSuggestions(['Honor Duels', 'Oral Storytelling', 'Ancestor Worship', 'Guild Patronage', 'Strict Etiquette', 'Masked Festivals'], customSuggestions['culture'])}
                        />
                    </div>
                </EditorGroup>
            )}

            <EditorGroup title="Connections" icon={Globe}>
                <SmartSelect label="Connected Characters" ids={entity.relatedCharacters || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, relatedCharacters: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Common among Species/Races/Flora/Fauna" ids={entity.relatedRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, relatedRaces: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Common in Locations" ids={entity.relatedLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, relatedLocations: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Events" ids={entity.pairedEvents || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEvents: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Common Occupations/Classes" ids={entity.relatedProfessions || []} type="occupation" all={allEntities} onChange={(ids) => onUpdate({ ...entity, relatedProfessions: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Organizations/Other groups" ids={entity.pairedConnectedOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedOtherGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            <EditorGroup title="Stats" icon={Zap}>
                <SmartSelect label="Related Skills/Spells/Other" ids={entity.pairedSkills || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkills: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            <EditorGroup title="Possessions" icon={Gem}>
                <SmartSelect label="Important Items" ids={entity.pairedItems || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItems: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Important Resources/Materials" ids={entity.relatedResouces || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, relatedResouces: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            <EditorGroup title="Secrets & Spoiling Lore" icon={Scroll}>
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Secrets / Spoilers / DM Notes</label>
                    <MarkdownEditor
                        value={entity.spoilerNotes || ''}
                        onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="Hidden cultural truths, forgotten origins..."
                    />
                </div>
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
