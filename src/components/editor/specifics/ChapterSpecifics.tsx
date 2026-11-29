import React from 'react';
import { Chapter, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { TraitListEditor } from '../TraitListEditor';
import { useTheme } from '../../../theme';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';
import { BookOpen, Globe, Scroll } from 'lucide-react';

interface Props {
    entity: Chapter;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Chapter>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

export const ChapterSpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'chapter', key);

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${
        isRoyal ? 'text-[#451a03] font-serif font-bold' : 'text-slate-500 font-black opacity-75'
    }`;

    return (
        <>
            {show('arcOrAct') && (
                <EditorGroup title="Chapter Metadata & Scene Beats" icon={BookOpen}>
                    <FormInput label="Arc / Act / Volume" value={entity.arcOrAct || ''} placeholder="e.g. Act I, Harvest Festival Arc..." onChange={(v: string) => onUpdate({ ...entity, arcOrAct: v })} gridSpan={3} />
                    <FormInput label="Chapter Status" value={entity.chapterStatus || ''} options={['Outline', 'Draft', 'Revised', 'Final']} onChange={(v: string) => onUpdate({ ...entity, chapterStatus: v })} gridSpan={3} />
                    <FormInput label="POV Character" value={entity.povCharacter || ''} placeholder="Point-of-view character..." onChange={(v: string) => onUpdate({ ...entity, povCharacter: v })} gridSpan={3} />
                    <FormInput label="Timeline Date / Timeframe" value={entity.timelineDate || ''} placeholder="e.g. Day 14, Autumn 666..." onChange={(v: string) => onUpdate({ ...entity, timelineDate: v })} gridSpan={3} />
                    <TraitListEditor
                        label="Key Scene Beats"
                        value={entity.keyBeats || ''}
                        onChange={val => onUpdate({ ...entity, keyBeats: val })}
                        placeholder="Add scene beat or plot turn..."
                        gridSpan={12}
                        suggestionCategory="chapter"
                        suggestions={mergeSuggestions(['Opening Hook', 'Inciting Incident', 'Midpoint Reveal', 'Climax', 'Cliffhanger'], customSuggestions['chapter'])}
                    />
                </EditorGroup>
            )}
            <EditorGroup title="Connections" icon={Globe}>
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Chapter Manuscript" icon={Scroll}>
                {show('content') && (
                    <div className="col-span-12 space-y-1.5">
                        <label className={labelClass}>Chapter Content</label>
                        <MarkdownEditor
                            value={entity.content || ''}
                            onChange={v => onUpdate({ ...entity, content: v })}
                            allEntities={allEntities}
                            minHeight="h-64"
                            placeholder="Write chapter scenes, dialogue, and [[Entity]] links..."
                        />
                    </div>
                )}
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Secrets / Spoilers / DM Notes</label>
                    <MarkdownEditor
                        value={entity.spoilerNotes || ''}
                        onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="Foreshadowing, hidden motivations, or outline notes..."
                    />
                </div>
            </EditorGroup>
        </>
    );
};
