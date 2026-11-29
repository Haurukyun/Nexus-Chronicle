import React from 'react';
import { Chapter, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay, MarkdownRenderer } from '../../ui';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { BulletListDisplay } from '../BulletListDisplay';
import { useWorldStore } from '../../../store/useWorldStore';
import { hasAnyContent, isFieldVisible, shouldHideEmptyFields } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Chapter;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const ChapterSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate }) => {
    const world = useWorldStore(state => state.world);
    const hideEmpty = shouldHideEmptyFields(world, entity);
    const show = (key: string) => isFieldVisible(world, 'chapter', key);

    const hasMeta = show('arcOrAct') && hasAnyContent(entity.arcOrAct, entity.chapterStatus, entity.povCharacter, entity.timelineDate, entity.keyBeats);
    const hasContent = show('content') && hasAnyContent(entity.content);
    const hasLinks = hasAnyContent(entity.pairedConnectedNotes);

    return (
        <div className="space-y-6">
            {hasMeta && (
                <ViewerSectionCard id="section-meta" title="Chapter Metadata & Scene Beats">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                        <FieldRow label="Arc / Act" value={entity.arcOrAct} />
                        <FieldRow label="Status" value={entity.chapterStatus} />
                        <FieldRow label="POV Character" value={entity.povCharacter} />
                        <FieldRow label="Timeline Date" value={entity.timelineDate} />
                    </div>
                    {hasAnyContent(entity.keyBeats) && (
                        <div className="mt-4 border-t border-current/10 pt-4">
                            <h4 className="text-xs font-black uppercase tracking-wider opacity-70 mb-2">Key Scene Beats</h4>
                            <BulletListDisplay raw={entity.keyBeats} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {hasContent && (
                <ViewerSectionCard id="section-profile" title="Chapter Manuscript">
                    <MarkdownRenderer content={entity.content!} allEntities={allEntities} onNavigate={onNavigate} />
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasLinks) && hasLinks && (
                <ViewerSectionCard id="section-links" title="Connected Lore Notes">
                    <LinksDisplay label="Connected Lore Notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                </ViewerSectionCard>
            )}
        </div>
    );
};
