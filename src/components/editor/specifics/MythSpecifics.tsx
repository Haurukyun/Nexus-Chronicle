import React from 'react';
import { Myth, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { TraitListEditor } from '../TraitListEditor';
import { useTheme } from '../../../theme';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';
import { Anchor, Gem, Globe, Info, Scroll, Tent, Zap } from 'lucide-react';

interface Props {
    entity: Myth;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Myth>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

export const MythSpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'myth', key);

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${
        isRoyal ? 'text-[#451a03] font-serif font-bold' : 'text-slate-500 font-black opacity-75'
    }`;

    return (
        <>
            <EditorGroup title="Secrets & Spoiling Lore" icon={Scroll}>
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Secrets / Spoilers / DM Notes</label>
                    <MarkdownEditor
                        value={entity.spoilerNotes || ''}
                        onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="The real historical truth behind the myth..."
                    />
                </div>
            </EditorGroup>
            <EditorGroup title="Basic" icon={Info}>
                {show('moralOrTheme') && (
                    <>
                        <FormInput label="Moral / Central Theme" value={entity.moralOrTheme || ''} placeholder="Core warning, lesson, or cultural theme..." onChange={(v: string) => onUpdate({ ...entity, moralOrTheme: v })} gridSpan={4} />
                        <FormInput label="Historical Truth (DM / Fact)" value={entity.historicalTruth || ''} placeholder="What actually happened behind the legend..." onChange={(v: string) => onUpdate({ ...entity, historicalTruth: v })} gridSpan={4} />
                        <FormInput label="Symbolism & Omens" value={entity.symbolism || ''} placeholder="Sacred emblems, motifs, or recurring omens..." onChange={(v: string) => onUpdate({ ...entity, symbolism: v })} gridSpan={4} />
                        <TraitListEditor
                            label="Cultural Variants & Retellings"
                            value={entity.culturalVariants || ''}
                            onChange={val => onUpdate({ ...entity, culturalVariants: val })}
                            placeholder="Add regional retelling or variant..."
                            gridSpan={12}
                            suggestionCategory="myth"
                            suggestions={mergeSuggestions(['Northern Oral Version', 'Clerical Canon', 'Heretical Apocrypha', 'Bardic Ballad'], customSuggestions['myth'])}
                        />
                    </>
                )}
                {show('traditions') && (
                    <div className="col-span-12 space-y-1.5">
                        <label className={labelClass}>Cultural Retellings & Traditions</label>
                        <MarkdownEditor
                            value={entity.traditions || ''}
                            onChange={v => onUpdate({ ...entity, traditions: v })}
                            allEntities={allEntities}
                            minHeight="h-36"
                            placeholder="How this myth is told, sung, or reenacted..."
                        />
                    </div>
                )}
                <SmartSelect label="Connected to other Myths, legends and stories" ids={entity.pairedOtherMyths || []} type="myth" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedOtherMyths: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Connections" icon={Globe}>
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Characters" ids={entity.pairedConnectedCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Locations" ids={entity.pairedConnectedLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedLocations: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Events" ids={entity.pairedEvents || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEvents: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Species/Races/Flora/Fauna" ids={entity.pairedConnectedRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedRaces: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Organizations/Other groups" ids={entity.pairedConnectedOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedOtherGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Occupations/Classes" ids={entity.pairedProfessions || []} type="occupation" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedProfessions: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Afflictions/Boons/Conditions" ids={entity.pairedConditions || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditions: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Traditions" icon={Tent}>
                <SmartSelect label="Connected to Cultures/Art" ids={entity.pairedCultures || []} type="culture" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedCultures: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Governance" icon={Anchor}>
                <SmartSelect label="Connected to Ideologies/Political groups" ids={entity.pairedConnectedPolGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedPolGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Teachings/Religious groups" ids={entity.pairedConnectedRelGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedRelGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Schools of Magic/Magical groups" ids={entity.pairedConnectedMagicGroups || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedMagicGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Technologies/Sciences" ids={entity.pairedConnectedTechGroups || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedTechGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Stats" icon={Zap}>
                <SmartSelect label="Connected to Skills/Spells/Other" ids={entity.pairedSkills || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkills: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Possessions" icon={Gem}>
                <SmartSelect label="Connected to Items" ids={entity.pairedItems || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItems: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Resources/Materials" ids={entity.pairedResources || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedResources: ids })} onCreate={onCreateNew} />
            </EditorGroup>
        </>
    );
};
