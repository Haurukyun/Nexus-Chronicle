import React from 'react';
import { Condition, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay, MarkdownRenderer } from '../../ui';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { BulletListDisplay } from '../BulletListDisplay';
import { useWorldStore } from '../../../store/useWorldStore';
import { hasAnyContent, isFieldVisible, shouldHideEmptyFields } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Condition;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const ConditionSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate }) => {
    const world = useWorldStore(state => state.world);
    const hideEmpty = shouldHideEmptyFields(world, entity);
    const show = (key: string) => isFieldVisible(world, 'condition', key);

    const hasProfile = hasAnyContent(entity.conditionType, entity.duration, entity.meansOfAttaining, entity.meansOfRemoving, entity.severityTier, entity.onsetAndTrigger, entity.cureOrCountermeasure, entity.symptoms, entity.pairedMyths);
    const hasFeatures = show('features') && hasAnyContent(entity.features);
    const hasTraditions = show('traditions') && hasAnyContent(entity.traditions);
    const hasMechanics = (show('statsList') && hasAnyContent(entity.statsListRequired)) ||
        hasAnyContent(entity.pairedSkillsPositive, entity.pairedSkillsNegative, entity.pairedSkillsOther);
    const hasGovernance = hasAnyContent(
        entity.pairedRacesPoliticalGroups, entity.pairedReligiousGroups,
        entity.pairedOtherGroups, entity.pairedMagicGroups, entity.pairedTechGroups
    );
    const hasEconomy = hasAnyContent(
        entity.pairedItemsPositive, entity.pairedItemsNegative, entity.pairedItemsOther,
        entity.pairedItemsAfflicting, entity.pairedResourcesPositive,
        entity.pairedResourcesNegative, entity.pairedResourcesOther
    );
    const hasLinks = hasAnyContent(
        entity.pairedConnectedConditionsPositive, entity.pairedConnectedConditionsNegative,
        entity.pairedConnectedConditionsOther, entity.pairedConnectedNotes,
        entity.pairedCharactersPositive, entity.pairedCharactersNegative,
        entity.pairedCharactersOther, entity.pairedCharactersConnected,
        entity.pairedLocationsPositive, entity.pairedLocationsNegative, entity.pairedLocationsOther,
        entity.pairedEventsPositive, entity.pairedEventsNegative, entity.pairedEventsOther,
        entity.pairedRacesPositive, entity.pairedRacesNegative, entity.pairedRacesOther
    );

    return (
        <div className="space-y-6">
            {(!hideEmpty || hasProfile) && hasProfile && (
                <ViewerSectionCard id="section-profile" title="Condition Vital Records">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                        <FieldRow label="Condition Type" value={entity.conditionType} />
                        <FieldRow label="Duration" value={entity.duration} />
                        {show('severityTier') && (
                            <>
                                <FieldRow label="Severity Tier" value={entity.severityTier} />
                                <FieldRow label="Onset & Trigger" value={entity.onsetAndTrigger} />
                                <FieldRow label="Cure / Countermeasure" value={entity.cureOrCountermeasure} fullWidth />
                            </>
                        )}
                        <FieldRow label="Ways of Attaining" value={entity.meansOfAttaining} fullWidth />
                        <FieldRow label="Ways of Removing" value={entity.meansOfRemoving} fullWidth />
                    </div>
                    {show('severityTier') && hasAnyContent(entity.symptoms) && (
                        <div className="mt-4 border-t border-current/10 pt-4">
                            <h4 className="text-xs font-black uppercase tracking-wider opacity-70 mb-2">Observable Symptoms</h4>
                            <BulletListDisplay raw={entity.symptoms} />
                        </div>
                    )}
                    {hasAnyContent(entity.pairedMyths) && (
                        <div className="mt-4 border-t border-current/10 pt-4">
                            <LinksDisplay label="Connected Myths & Legends" ids={entity.pairedMyths || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {hasFeatures && (
                <ViewerSectionCard id="section-traits" title="Prominent Features & Symptoms">
                    <BulletListDisplay raw={entity.features} />
                </ViewerSectionCard>
            )}

            {hasTraditions && (
                <ViewerSectionCard id="section-traditions" title="Traditions & Lore">
                    <MarkdownRenderer content={entity.traditions!} allEntities={allEntities} onNavigate={onNavigate} />
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasMechanics) && hasMechanics && (
                <ViewerSectionCard id="section-mechanics" title="Stat Modifiers & Triggers">
                    {show('statsList') && <FieldRow label="Stat / Attribute Modifiers" value={entity.statsListRequired} fullWidth />}
                    {hasAnyContent(entity.pairedSkillsPositive, entity.pairedSkillsNegative, entity.pairedSkillsOther) && (
                        <div className="mt-4 space-y-3 border-t border-current/10 pt-4">
                            <LinksDisplay label="Caused by Positive Skills / Spells" ids={entity.pairedSkillsPositive || []} all={allEntities} onNav={onNavigate} />
                            <LinksDisplay label="Caused by Negative Skills / Spells" ids={entity.pairedSkillsNegative || []} all={allEntities} onNav={onNavigate} />
                            <LinksDisplay label="Caused by Neutral Skills / Spells" ids={entity.pairedSkillsOther || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasEconomy) && hasEconomy && (
                <ViewerSectionCard id="section-economy" title="Items & Resources">
                    <div className="space-y-3">
                        <LinksDisplay label="Boon Caused by Items" ids={entity.pairedItemsPositive || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affliction Caused by Items" ids={entity.pairedItemsNegative || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Other Condition Caused by Items" ids={entity.pairedItemsOther || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affecting Items" ids={entity.pairedItemsAfflicting || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Caused by Positive Resources" ids={entity.pairedResourcesPositive || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Caused by Negative Resources" ids={entity.pairedResourcesNegative || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Caused by Neutral Resources" ids={entity.pairedResourcesOther || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasGovernance) && hasGovernance && (
                <ViewerSectionCard id="section-governance" title="Groups & Teachings">
                    <div className="space-y-3">
                        <LinksDisplay label="Political Groups" ids={entity.pairedRacesPoliticalGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Religious Groups" ids={entity.pairedReligiousGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Organizations" ids={entity.pairedOtherGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Magical Groups" ids={entity.pairedMagicGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Scientific / Tech Groups" ids={entity.pairedTechGroups || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasLinks) && hasLinks && (
                <ViewerSectionCard id="section-links" title="Affected Entities & Connections">
                    <div className="space-y-3">
                        <LinksDisplay label="Related Boons" ids={entity.pairedConnectedConditionsPositive || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Related Afflictions" ids={entity.pairedConnectedConditionsNegative || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Related Other Conditions" ids={entity.pairedConnectedConditionsOther || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Lore Notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affecting Characters Positively" ids={entity.pairedCharactersPositive || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affecting Characters Negatively" ids={entity.pairedCharactersNegative || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affecting Characters (Other)" ids={entity.pairedCharactersOther || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Characters" ids={entity.pairedCharactersConnected || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affecting Locations Positively" ids={entity.pairedLocationsPositive || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affecting Locations Negatively" ids={entity.pairedLocationsNegative || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affecting Locations (Other)" ids={entity.pairedLocationsOther || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affecting Events Positively" ids={entity.pairedEventsPositive || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affecting Events Negatively" ids={entity.pairedEventsNegative || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affecting Events (Other)" ids={entity.pairedEventsOther || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affecting Species Positively" ids={entity.pairedRacesPositive || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affecting Species Negatively" ids={entity.pairedRacesNegative || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affecting Species (Other)" ids={entity.pairedRacesOther || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}
        </div>
    );
};
