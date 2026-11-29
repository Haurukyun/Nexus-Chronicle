import React from 'react';
import { Chapter, WorldEntity } from '../../../types';
import { LinksDisplay, MarkdownRenderer } from '../../ui';
import { ViewerSectionCard } from '../ViewerSectionCard';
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

    const hasContent = show('content') && hasAnyContent(entity.content);
    const hasLinks = hasAnyContent(entity.pairedConnectedNotes);

    return (
        <div className="space-y-6">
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
