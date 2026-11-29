import React from 'react';
import { Culture, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay, MarkdownRenderer } from '../../ui';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { BulletListDisplay } from '../BulletListDisplay';
import { useWorldStore } from '../../../store/useWorldStore';
import { hasAnyContent, isFieldVisible, shouldHideEmptyFields } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Culture;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const CultureSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate }) => {
    const world = useWorldStore(state => state.world);
    const hideEmpty = shouldHideEmptyFields(world, entity);
    const show = (key: string) => isFieldVisible(world, 'culture', key);

    const hasProfile = hasAnyContent(entity.typeCulture, entity.population, entity.creationTime, entity.endTIme, entity.pairedOtherMyths);
    const hasCultureDetails = show('valuesAndTaboos') && hasAnyContent(
        entity.valuesAndTaboos, entity.cuisineAndFestivals, entity.fashionAndAttire,
        entity.architectureStyle, entity.namingConventions, entity.ritesOfPassage
    );
    const hasTraits = show('traits') && hasAnyContent(entity.traits);
    const hasTraditions = (show('traditions') && hasAnyContent(entity.traditions)) || hasAnyContent(entity.succedingCultures, entity.preceedingCultures);
    const hasLinks = hasAnyContent(
        entity.relatedCharacters, entity.relatedRaces, entity.relatedLocations,
        entity.pairedEvents, entity.relatedProfessions, entity.pairedConnectedNotes
    );
    const hasMechanics = hasAnyContent(entity.pairedSkills);
    const hasEconomy = hasAnyContent(entity.pairedItems, entity.relatedResouces);
    const hasGovernance = hasAnyContent(
        entity.pairedConnectedPolGroups, entity.pairedConnectedReligiousGroups,
        entity.pairedConnectedOtherGroups, entity.pairedConnectedMagicGroups, entity.pairedConnectedTechGroups
    );

    return (
        <div className="space-y-6">
            {(!hideEmpty || hasProfile) && hasProfile && (
                <ViewerSectionCard id="section-profile" title="Cultural Vital Records">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                        <FieldRow label="Type" value={entity.typeCulture} />
                        <FieldRow label="Estimated Population" value={entity.population} />
                        <FieldRow label="Date of Origin" value={entity.creationTime} />
                        <FieldRow label="Date of End" value={entity.endTIme} />
                    </div>
                    {hasAnyContent(entity.pairedOtherMyths) && (
                        <div className="mt-4 border-t border-current/10 pt-4">
                            <LinksDisplay label="Connected Myths & Legends" ids={entity.pairedOtherMyths || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {hasTraits && (
                <ViewerSectionCard id="section-traits" title="Unique & Defining Features">
                    <BulletListDisplay raw={entity.traits} />
                </ViewerSectionCard>
            )}

            {hasCultureDetails && (
                <ViewerSectionCard id="section-culture-details" title="Values, Fashion, Cuisine & Architecture">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
                        <FieldRow label="Fashion & Attire" value={entity.fashionAndAttire} />
                        <FieldRow label="Architecture Style" value={entity.architectureStyle} />
                        <FieldRow label="Naming Conventions" value={entity.namingConventions} />
                        <FieldRow label="Rites of Passage" value={entity.ritesOfPassage} />
                    </div>
                    {hasAnyContent(entity.valuesAndTaboos, entity.cuisineAndFestivals) && (
                        <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${hasAnyContent(entity.fashionAndAttire, entity.architectureStyle, entity.namingConventions, entity.ritesOfPassage) ? 'mt-4 pt-4 border-t border-current/10' : ''}`}>
                            {hasAnyContent(entity.valuesAndTaboos) && (
                                <div>
                                    <h4 className="text-xs font-black uppercase tracking-wider opacity-70 mb-2">Core Values &amp; Taboos</h4>
                                    <BulletListDisplay raw={entity.valuesAndTaboos} />
                                </div>
                            )}
                            {hasAnyContent(entity.cuisineAndFestivals) && (
                                <div>
                                    <h4 className="text-xs font-black uppercase tracking-wider opacity-70 mb-2">Cuisine &amp; Festivals</h4>
                                    <BulletListDisplay raw={entity.cuisineAndFestivals} />
                                </div>
                            )}
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasTraditions) && hasTraditions && (
                <ViewerSectionCard id="section-traditions" title="Traditions, Customs & Lineage">
                    {show('traditions') && hasAnyContent(entity.traditions) && (
                        <div className="mb-4">
                            <MarkdownRenderer content={entity.traditions!} allEntities={allEntities} onNavigate={onNavigate} />
                        </div>
                    )}
                    {hasAnyContent(entity.preceedingCultures, entity.succedingCultures) && (
                        <div className={`space-y-3 ${show('traditions') && hasAnyContent(entity.traditions) ? 'border-t border-current/10 pt-4' : ''}`}>
                            <LinksDisplay label="Preceding Cultures / Art" ids={entity.preceedingCultures || []} all={allEntities} onNav={onNavigate} />
                            <LinksDisplay label="Succeeding Cultures / Art" ids={entity.succedingCultures || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasLinks) && hasLinks && (
                <ViewerSectionCard id="section-links" title="Peoples, Places & Events">
                    <div className="space-y-3">
                        <LinksDisplay label="Connected Characters" ids={entity.relatedCharacters || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Common Among Species" ids={entity.relatedRaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Common in Locations" ids={entity.relatedLocations || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Events" ids={entity.pairedEvents || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Common Occupations / Classes" ids={entity.relatedProfessions || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Lore Notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasMechanics) && hasMechanics && (
                <ViewerSectionCard id="section-mechanics" title="Arts, Skills & Teachings">
                    <LinksDisplay label="Related Skills / Spells" ids={entity.pairedSkills || []} all={allEntities} onNav={onNavigate} />
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasEconomy) && hasEconomy && (
                <ViewerSectionCard id="section-economy" title="Artifacts & Resources">
                    <div className="space-y-3">
                        <LinksDisplay label="Important Items" ids={entity.pairedItems || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Important Resources / Materials" ids={entity.relatedResouces || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasGovernance) && hasGovernance && (
                <ViewerSectionCard id="section-governance" title="Groups & Institutions">
                    <div className="space-y-3">
                        <LinksDisplay label="Political Groups" ids={entity.pairedConnectedPolGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Religious Groups" ids={entity.pairedConnectedReligiousGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Organizations" ids={entity.pairedConnectedOtherGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Magical Groups" ids={entity.pairedConnectedMagicGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Scientific / Tech Groups" ids={entity.pairedConnectedTechGroups || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}
        </div>
    );
};
