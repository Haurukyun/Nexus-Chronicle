import React from 'react';
import { Resource, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay, MarkdownRenderer } from '../../ui';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { BulletListDisplay } from '../BulletListDisplay';
import { useWorldStore } from '../../../store/useWorldStore';
import { hasAnyContent, isFieldVisible, shouldHideEmptyFields } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Resource;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const ResourceSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate }) => {
    const world = useWorldStore(state => state.world);
    const hideEmpty = shouldHideEmptyFields(world, entity);
    const show = (key: string) => isFieldVisible(world, 'resource', key);

    const hasProfile = hasAnyContent(entity.resourceType, entity.biomeType, entity.density, entity.hardness, entity.rarity, entity.harvestMethod, entity.refinementProcess, entity.volatilityOrShelfLife, entity.substitutes, entity.pairedMyths);
    const hasFeatures = show('features') && hasAnyContent(entity.features);
    const hasTraditions = (show('traditions') && hasAnyContent(entity.traditions)) || hasAnyContent(entity.relatedCultures);
    const hasMechanics = (show('statsList') && hasAnyContent(entity.otherStats)) || hasAnyContent(entity.pairedResourcesRequire, entity.pairedResourcesCreate);
    const hasEconomy = hasAnyContent(
        entity.priceCurrencies, entity.relatedResources, entity.madeIntoResources,
        entity.madeFromResources, entity.pairedItemMade, entity.pairedItemProduced, entity.pairedUsedResourcesRaces
    );
    const hasLinks = hasAnyContent(
        entity.connectedLocations, entity.usedProfessions, entity.producedProfessions,
        entity.pairedProducedFromRaces, entity.pairedConnectedNotes, entity.pairedCharacter,
        entity.pairedConnectedRaces, entity.pairedConditionsPositive,
        entity.pairedConditionsNegative, entity.pairedConditionsOther
    );
    const hasGovernance = hasAnyContent(
        entity.pairedConnectedPoliticalGroups, entity.pairedConnectedReligiousGroups,
        entity.pairedConnectedOtherGroups, entity.pairedConnectedMagicGroups, entity.pairedConnectedTechGroups
    );

    return (
        <div className="space-y-6">
            {(!hideEmpty || hasProfile) && hasProfile && (
                <ViewerSectionCard id="section-profile" title="Material & Vital Properties">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                        <FieldRow label="Resource Type" value={entity.resourceType} />
                        <FieldRow label="Found in Biomes" value={entity.biomeType} />
                        <FieldRow label="Rarity" value={entity.rarity} />
                        <FieldRow label="Density" value={entity.density} />
                        <FieldRow label="Hardness" value={entity.hardness} />
                        {show('harvestMethod') && (
                            <>
                                <FieldRow label="Harvest / Extraction Method" value={entity.harvestMethod} />
                                <FieldRow label="Refinement Process" value={entity.refinementProcess} />
                                <FieldRow label="Volatility / Shelf Life" value={entity.volatilityOrShelfLife} />
                                <FieldRow label="Substitutes / Equivalents" value={entity.substitutes} />
                            </>
                        )}
                    </div>
                    {hasAnyContent(entity.pairedMyths) && (
                        <div className="mt-4 border-t border-current/10 pt-4">
                            <LinksDisplay label="Connected Myths & Legends" ids={entity.pairedMyths || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {hasFeatures && (
                <ViewerSectionCard id="section-traits" title="Physical Properties & Features">
                    <BulletListDisplay raw={entity.features} />
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasEconomy) && hasEconomy && (
                <ViewerSectionCard id="section-economy" title="Value, Refining & Crafting">
                    <FieldRow label="Price in Currencies" value={entity.priceCurrencies} fullWidth />
                    {hasAnyContent(
                        entity.relatedResources, entity.madeIntoResources, entity.madeFromResources,
                        entity.pairedItemMade, entity.pairedItemProduced, entity.pairedUsedResourcesRaces
                    ) && (
                        <div className="mt-4 space-y-3 border-t border-current/10 pt-4">
                            <LinksDisplay label="Related Resources" ids={entity.relatedResources || []} all={allEntities} onNav={onNavigate} />
                            <LinksDisplay label="Refined Into" ids={entity.madeIntoResources || []} all={allEntities} onNav={onNavigate} />
                            <LinksDisplay label="Created From" ids={entity.madeFromResources || []} all={allEntities} onNav={onNavigate} />
                            <LinksDisplay label="Used to Craft Items" ids={entity.pairedItemMade || []} all={allEntities} onNav={onNavigate} />
                            <LinksDisplay label="Produced by Items" ids={entity.pairedItemProduced || []} all={allEntities} onNav={onNavigate} />
                            <LinksDisplay label="Used by Species" ids={entity.pairedUsedResourcesRaces || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasMechanics) && hasMechanics && (
                <ViewerSectionCard id="section-mechanics" title="Properties & Arcane Interactions">
                    {show('statsList') && <FieldRow label="Other Physical Properties" value={entity.otherStats} fullWidth />}
                    {hasAnyContent(entity.pairedResourcesRequire, entity.pairedResourcesCreate) && (
                        <div className="mt-4 space-y-3 border-t border-current/10 pt-4">
                            <LinksDisplay label="Required by Skills / Spells" ids={entity.pairedResourcesRequire || []} all={allEntities} onNav={onNavigate} />
                            <LinksDisplay label="Created by Skills / Spells" ids={entity.pairedResourcesCreate || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasTraditions) && hasTraditions && (
                <ViewerSectionCard id="section-traditions" title="Traditions & Cultural Uses">
                    {show('traditions') && hasAnyContent(entity.traditions) && (
                        <div className="mb-4">
                            <MarkdownRenderer content={entity.traditions!} allEntities={allEntities} onNavigate={onNavigate} />
                        </div>
                    )}
                    {hasAnyContent(entity.relatedCultures) && (
                        <div className={show('traditions') && hasAnyContent(entity.traditions) ? 'border-t border-current/10 pt-4' : ''}>
                            <LinksDisplay label="Connected Cultures / Art" ids={entity.relatedCultures || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasLinks) && hasLinks && (
                <ViewerSectionCard id="section-links" title="Origins, Usage & Connections">
                    <div className="space-y-3">
                        <LinksDisplay label="Found in Locations" ids={entity.connectedLocations || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Used by Occupations" ids={entity.usedProfessions || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Produced by Occupations" ids={entity.producedProfessions || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Produced from Species" ids={entity.pairedProducedFromRaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Characters" ids={entity.pairedCharacter || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Species" ids={entity.pairedConnectedRaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Lore Notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Causing Boons" ids={entity.pairedConditionsPositive || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Causing Afflictions" ids={entity.pairedConditionsNegative || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Causing Other Conditions" ids={entity.pairedConditionsOther || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasGovernance) && hasGovernance && (
                <ViewerSectionCard id="section-governance" title="Factions & Trade Control">
                    <div className="space-y-3">
                        <LinksDisplay label="Political Groups" ids={entity.pairedConnectedPoliticalGroups || []} all={allEntities} onNav={onNavigate} />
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
