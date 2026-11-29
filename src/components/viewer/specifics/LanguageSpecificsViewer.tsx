import React from 'react';
import { Language, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay, MarkdownRenderer } from '../../ui';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { useWorldStore } from '../../../store/useWorldStore';
import { hasAnyContent, isFieldVisible, shouldHideEmptyFields } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Language;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const LanguageSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate }) => {
    const world = useWorldStore(state => state.world);
    const hideEmpty = shouldHideEmptyFields(world, entity);
    const show = (key: string) => isFieldVisible(world, 'language', key);

    const hasProfile = hasAnyContent(
        entity.speakerCount,
        show('languageFamily') ? entity.languageFamily : undefined,
        entity.predecessorLanguages,
        entity.followingLanguages
    );
    const hasTraditions = show('traditions') && hasAnyContent(entity.traditions);
    const hasLinks = hasAnyContent(
        entity.pairedConnectedNotes, entity.pairedConnectedProfessions,
        entity.pairedCharacter, entity.pairedLocations, entity.usedByRaces
    );
    const hasGovernance = hasAnyContent(
        entity.usedInPoliticalGroups, entity.usedInOtherGroups,
        entity.usedInReligiousGroups, entity.usedInMagicalGroups, entity.usedInTechGroups
    );

    return (
        <div className="space-y-6">
            {(!hideEmpty || hasProfile) && hasProfile && (
                <ViewerSectionCard id="section-profile" title="Linguistic Vital Records">
                    <FieldRow label="Estimated Speaker Count" value={entity.speakerCount} fullWidth />
                    {hasAnyContent(show('languageFamily') ? entity.languageFamily : undefined, entity.predecessorLanguages, entity.followingLanguages) && (
                        <div className="mt-4 space-y-3 border-t border-current/10 pt-4">
                            {show('languageFamily') && <LinksDisplay label="Language Family" ids={entity.languageFamily || []} all={allEntities} onNav={onNavigate} />}
                            <LinksDisplay label="Predecessor Languages" ids={entity.predecessorLanguages || []} all={allEntities} onNav={onNavigate} />
                            <LinksDisplay label="Evolved Into" ids={entity.followingLanguages || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {hasTraditions && (
                <ViewerSectionCard id="section-traditions" title="Traditions & Script Lore">
                    <MarkdownRenderer content={entity.traditions!} allEntities={allEntities} onNavigate={onNavigate} />
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasLinks) && hasLinks && (
                <ViewerSectionCard id="section-links" title="Speakers, Regions & Connections">
                    <div className="space-y-3">
                        <LinksDisplay label="Connected Characters" ids={entity.pairedCharacter || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Locations" ids={entity.pairedLocations || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Spoken by Species" ids={entity.usedByRaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Spoken by Occupations" ids={entity.pairedConnectedProfessions || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Lore Notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasGovernance) && hasGovernance && (
                <ViewerSectionCard id="section-governance" title="Groups & Institutions">
                    <div className="space-y-3">
                        <LinksDisplay label="Political Groups" ids={entity.usedInPoliticalGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Organizations" ids={entity.usedInOtherGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Religious Groups" ids={entity.usedInReligiousGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Magical Groups" ids={entity.usedInMagicalGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Scientific / Tech Groups" ids={entity.usedInTechGroups || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}
        </div>
    );
};
