import React from 'react';
import { Note, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay, MarkdownRenderer } from '../../ui';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { BulletListDisplay } from '../BulletListDisplay';
import { useWorldStore } from '../../../store/useWorldStore';
import { hasAnyContent, isFieldVisible, shouldHideEmptyFields } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Note;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const NoteSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate }) => {
    const world = useWorldStore(state => state.world);
    const hideEmpty = shouldHideEmptyFields(world, entity);
    const show = (key: string) => isFieldVisible(world, 'note', key);

    const hasMeta = show('noteCategory') && hasAnyContent(entity.noteCategory, entity.canonStatus);
    const hasNotesBody = show('notes') && hasAnyContent(entity.notes, entity.textNote);
    const hasLinks = hasAnyContent(
        entity.pairedConnectedChapters, entity.pairedConnectedNote, entity.pairedConnectedCharacter,
        entity.pairedConnectedLocation, entity.pairedConnectedEvents, entity.pairedConnectedRaces,
        entity.pairedConnectedProfessions, entity.pairedConnectedConditions,
        entity.pairedConnectedMyths, entity.localLanguages
    );
    const hasTraditions = hasAnyContent(entity.pairedConnectedCultures);
    const hasGovernance = hasAnyContent(
        entity.pairedConnectedPolGroups, entity.pairedConnectedOtherGroups,
        entity.pairedConnectedRelGroups, entity.pairedConnectedMagicGroups, entity.pairedConnectedTechGroups
    );
    const hasMechanics = hasAnyContent(entity.pairedConnectedSkills);
    const hasEconomy = hasAnyContent(entity.pairedConnectedItems, entity.pairedConnectedResources, entity.localCurrencies);

    return (
        <div className="space-y-6">
            {hasMeta && (
                <ViewerSectionCard id="section-meta" title="Classification & Canon Status">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                        <FieldRow label="Category" value={entity.noteCategory} />
                        <FieldRow label="Canon Status" value={entity.canonStatus} />
                    </div>
                </ViewerSectionCard>
            )}
            {hasNotesBody && (
                <ViewerSectionCard id="section-profile" title="Chronicle Notes">
                    <div className="space-y-4">
                        {hasAnyContent(entity.notes) && (
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">Bullet Notes</div>
                                <BulletListDisplay raw={entity.notes} />
                            </div>
                        )}
                        {hasAnyContent(entity.textNote) && (
                            <div className={hasAnyContent(entity.notes) ? 'border-t border-current/10 pt-4' : ''}>
                                <MarkdownRenderer content={entity.textNote!} allEntities={allEntities} onNavigate={onNavigate} />
                            </div>
                        )}
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasLinks) && hasLinks && (
                <ViewerSectionCard id="section-links" title="Referenced Entities & Lore">
                    <div className="space-y-3">
                        <LinksDisplay label="Connected Chapters" ids={entity.pairedConnectedChapters || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Notes" ids={entity.pairedConnectedNote || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Characters" ids={entity.pairedConnectedCharacter || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Locations" ids={entity.pairedConnectedLocation || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Events" ids={entity.pairedConnectedEvents || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Species" ids={entity.pairedConnectedRaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Occupations" ids={entity.pairedConnectedProfessions || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Conditions" ids={entity.pairedConnectedConditions || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Myths & Legends" ids={entity.pairedConnectedMyths || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Languages" ids={entity.localLanguages || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasTraditions) && hasTraditions && (
                <ViewerSectionCard id="section-traditions" title="Cultures & Art">
                    <LinksDisplay label="Connected Cultures / Art" ids={entity.pairedConnectedCultures || []} all={allEntities} onNav={onNavigate} />
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasGovernance) && hasGovernance && (
                <ViewerSectionCard id="section-governance" title="Factions & Teachings">
                    <div className="space-y-3">
                        <LinksDisplay label="Political Groups" ids={entity.pairedConnectedPolGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Organizations" ids={entity.pairedConnectedOtherGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Religious Groups" ids={entity.pairedConnectedRelGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Magical Groups" ids={entity.pairedConnectedMagicGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Scientific / Tech Groups" ids={entity.pairedConnectedTechGroups || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasMechanics) && hasMechanics && (
                <ViewerSectionCard id="section-mechanics" title="Skills & Spells">
                    <LinksDisplay label="Connected Skills / Spells" ids={entity.pairedConnectedSkills || []} all={allEntities} onNav={onNavigate} />
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasEconomy) && hasEconomy && (
                <ViewerSectionCard id="section-economy" title="Items, Resources & Currencies">
                    <div className="space-y-3">
                        <LinksDisplay label="Connected Items" ids={entity.pairedConnectedItems || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Resources" ids={entity.pairedConnectedResources || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Currencies" ids={entity.localCurrencies || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}
        </div>
    );
};
