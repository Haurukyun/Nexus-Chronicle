import React from 'react';
import { Note, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { TraitListEditor } from '../TraitListEditor';
import { useTheme } from '../../../theme';
import { useWorldStore } from '../../../store/useWorldStore';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';
import { Anchor, Gem, Globe, Info, Scroll, Tent, Zap } from 'lucide-react';

interface Props {
    entity: Note;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Note>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

export const NoteSpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const show = (key: string) => isFieldVisible(world, 'note', key);

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${isRoyal ? 'text-[#451a03] font-serif font-bold' : 'text-slate-500 font-black opacity-75'
        }`;

    return (
        <>
            {show('noteCategory') && (
                <EditorGroup title="Classification & Canon Status" icon={Info}>
                    <FormInput label="Note Category" value={entity.noteCategory || ''} options={['World Rule', 'Prophecy', 'Mystery', 'Lore', 'Mechanics']} onChange={(v: string) => onUpdate({ ...entity, noteCategory: v })} gridSpan={6} />
                    <FormInput label="Canon Status" value={entity.canonStatus || ''} options={['Canon', 'Rumor', 'Theory', 'Retcon']} onChange={(v: string) => onUpdate({ ...entity, canonStatus: v })} gridSpan={6} />
                </EditorGroup>
            )}
            {show('notes') && (
                <EditorGroup title="Note Content" icon={Scroll}>
                    <div className="col-span-12">
                        <TraitListEditor
                            label="Bullet Notes"
                            value={entity.notes || ''}
                            onChange={val => onUpdate({ ...entity, notes: val })}
                            placeholder="Add key bullet point..."
                            suggestionCategory="note"
                            suggestions={[]}
                        />
                    </div>
                    <div className="col-span-12 space-y-1.5">
                        <label className={labelClass}>Free-Form Notes</label>
                        <MarkdownEditor
                            value={entity.textNote || ''}
                            onChange={v => onUpdate({ ...entity, textNote: v })}
                            allEntities={allEntities}
                            minHeight="h-48"
                            placeholder="Detailed lore notes, world rules, and [[Entity]] links..."
                        />
                    </div>
                    <div className="col-span-12 space-y-1.5">
                        <label className={labelClass}>Secrets / Spoilers / DM Notes</label>
                        <MarkdownEditor
                            value={entity.spoilerNotes || ''}
                            onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                            allEntities={allEntities}
                            minHeight="h-36"
                            placeholder="DM-only spoilers or hidden lore..."
                        />
                    </div>
                </EditorGroup>
            )}
            <EditorGroup title="Connections" icon={Globe}>
                <SmartSelect label="Connected to Chapters" ids={entity.pairedConnectedChapters || []} type="chapter" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedChapters: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNote || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNote: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Characters" ids={entity.pairedConnectedCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Locations/Geography" ids={entity.pairedConnectedLocation || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedLocation: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Events" ids={entity.pairedConnectedEvents || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedEvents: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Species/Races/Flora/Fauna" ids={entity.pairedConnectedRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedRaces: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Organizations/Other groups" ids={entity.pairedConnectedOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedOtherGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Occupations/Classes" ids={entity.pairedConnectedProfessions || []} type="occupation" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedProfessions: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Afflictions/Boons/Conditions" ids={entity.pairedConnectedConditions || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedConditions: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Basic" icon={Info}>
                <SmartSelect label="Connected to Myths/Legends/Stories" ids={entity.pairedConnectedMyths || []} type="myth" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedMyths: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Languages" ids={entity.localLanguages || []} type="language" all={allEntities} onChange={(ids) => onUpdate({ ...entity, localLanguages: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Traditions" icon={Tent}>
                <SmartSelect label="Connected to Culture/Art" ids={entity.pairedConnectedCultures || []} type="culture" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedCultures: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Governance" icon={Anchor}>
                <SmartSelect label="Connected to Ideologies/Political groups" ids={entity.pairedConnectedPolGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedPolGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Teachings/Religious groups" ids={entity.pairedConnectedRelGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedRelGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Schools of Magic/Magical groups" ids={entity.pairedConnectedMagicGroups || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedMagicGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Sciences/Technological groups" ids={entity.pairedConnectedTechGroups || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedTechGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Stats" icon={Zap}>
                <SmartSelect label="Connected to Skills/Spells/Other" ids={entity.pairedConnectedSkills || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedSkills: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Possessions" icon={Gem}>
                <SmartSelect label="Connected to Items" ids={entity.pairedConnectedItems || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedItems: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Resources/Materials" ids={entity.pairedConnectedResources || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedResources: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Currencies" ids={entity.localCurrencies || []} type="currency" all={allEntities} onChange={(ids) => onUpdate({ ...entity, localCurrencies: ids })} onCreate={onCreateNew} />
            </EditorGroup>
        </>
    );
};
