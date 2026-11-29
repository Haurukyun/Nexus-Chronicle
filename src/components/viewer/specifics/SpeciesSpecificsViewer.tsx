import React from 'react';
import { Species, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay, MarkdownRenderer } from '../../ui';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { BulletListDisplay } from '../BulletListDisplay';
import { useWorldStore } from '../../../store/useWorldStore';
import { hasAnyContent, isFieldVisible, shouldHideEmptyFields } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Species;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const SpeciesSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate, backlinks }) => {
    const world = useWorldStore(state => state.world);
    const hideEmpty = shouldHideEmptyFields(world, entity);
    const show = (key: string) => isFieldVisible(world, 'species', key);

    const memberIds = [...new Set([...(entity.pairedCharacter || []), ...(backlinks?.members || [])])];

    const hasProfile = hasAnyContent(
        entity.beingType, entity.sentience, entity.memberCount, entity.age,
        entity.ageAdult, entity.ageOldest, entity.height, entity.weight,
        entity.dietAndMetabolism, entity.habitatAndBiomes, entity.lifeCycle,
        entity.socialStructure, entity.sensoryCapabilities, entity.immunitiesAndResistances,
        entity.commonNames, entity.commonFamilyNames,
        entity.localLanguages, entity.pairedConnectedMyths
    );

    const hasTraits = (show('strengths') && hasAnyContent(entity.strengths)) ||
        (show('weaknesses') && hasAnyContent(entity.weaknesses)) ||
        (show('traits') && hasAnyContent(entity.traits));

    const hasTraditions = (show('traditions') && hasAnyContent(entity.traditions)) || hasAnyContent(entity.relatedCultures);
    const hasEconomy = hasAnyContent(
        entity.localCurrencies, entity.pairedProducedFromResources,
        entity.pairedUsedResourcesResources, entity.pairedConnectedItems, entity.pairedConnectedResources
    );
    const hasMechanics = (show('statsList') && hasAnyContent(entity.statsList)) || hasAnyContent(entity.pairedSkills);
    const hasGovernance = hasAnyContent(
        entity.commonInPoliticalGroups, entity.commonInOtherGroups,
        entity.commonInReligiousGroups, entity.commonInMagicGroups, entity.commonInTechGroups
    );
    const hasLinks = hasAnyContent(
        entity.relatedRaces, entity.evolvedIntoRaces, entity.evolvedFromRaces, memberIds,
        entity.pairedConnectedPlaces, entity.commonProfessions,
        entity.pairedConditionsPositive, entity.pairedConditionsNegative, entity.pairedConditionsOther,
        entity.pairedConnectedNotes, entity.connectedEvents
    );

    return (
        <div className="space-y-6">
            {(!hideEmpty || hasProfile) && (
                <ViewerSectionCard id="section-profile" title="Biological & Vital Records">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                        <FieldRow label="Type of Being" value={entity.beingType} />
                        <FieldRow label="Level of Sapience" value={entity.sentience} />
                        <FieldRow label="Estimated Population" value={entity.memberCount} />
                        <FieldRow label="Average Lifespan" value={entity.age} />
                        <FieldRow label="Average Adulthood" value={entity.ageAdult} />
                        <FieldRow label="Oldest Known" value={entity.ageOldest} />
                        <FieldRow label="Average Size" value={entity.height} />
                        <FieldRow label="Average Weight" value={entity.weight} />
                        {show('dietAndMetabolism') && (
                            <>
                                <FieldRow label="Diet & Metabolism" value={entity.dietAndMetabolism} />
                                <FieldRow label="Habitat & Biomes" value={entity.habitatAndBiomes} />
                                <FieldRow label="Social Structure" value={entity.socialStructure} />
                                <FieldRow label="Life Cycle & Maturity" value={entity.lifeCycle} />
                                <FieldRow label="Sensory Capabilities" value={entity.sensoryCapabilities} />
                                <FieldRow label="Immunities & Resistances" value={entity.immunitiesAndResistances} />
                            </>
                        )}
                        <FieldRow label="Common Given Names" value={entity.commonNames} fullWidth />
                        <FieldRow label="Common Family / Clan Names" value={entity.commonFamilyNames} fullWidth />
                    </div>
                    {hasAnyContent(entity.localLanguages, entity.pairedConnectedMyths) && (
                        <div className="mt-4 space-y-3 border-t border-current/10 pt-4">
                            <LinksDisplay label="Commonly Spoken Languages" ids={entity.localLanguages || []} all={allEntities} onNav={onNavigate} />
                            <LinksDisplay label="Connected Myths & Legends" ids={entity.pairedConnectedMyths || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {hasTraits && (
                <ViewerSectionCard id="section-traits" title="Traits, Strengths & Weaknesses">
                    <div className="space-y-5">
                        {show('traits') && hasAnyContent(entity.traits) && (
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">Defining Features & Traits</div>
                                <BulletListDisplay raw={entity.traits} />
                            </div>
                        )}
                        {show('strengths') && hasAnyContent(entity.strengths) && (
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">Strengths & Advantages</div>
                                <BulletListDisplay raw={entity.strengths} />
                            </div>
                        )}
                        {show('weaknesses') && hasAnyContent(entity.weaknesses) && (
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">Weaknesses & Vulnerabilities</div>
                                <BulletListDisplay raw={entity.weaknesses} />
                            </div>
                        )}
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasTraditions) && hasTraditions && (
                <ViewerSectionCard id="section-traditions" title="Traditions & Culture">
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

            {(!hideEmpty || hasMechanics) && hasMechanics && (
                <ViewerSectionCard id="section-mechanics" title="Stats & Knowledge">
                    {show('statsList') && <FieldRow label="Stats / Attributes" value={entity.statsList} fullWidth />}
                    {hasAnyContent(entity.pairedSkills) && (
                        <div className="mt-3">
                            <LinksDisplay label="Common Skills / Spells" ids={entity.pairedSkills || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasEconomy) && hasEconomy && (
                <ViewerSectionCard id="section-economy" title="Inventory & Resources">
                    <div className="space-y-3">
                        <LinksDisplay label="Commonly Used Currencies" ids={entity.localCurrencies || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Resources Produced from Species" ids={entity.pairedProducedFromResources || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Resources Used by Species" ids={entity.pairedUsedResourcesResources || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Items" ids={entity.pairedConnectedItems || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Resources / Materials" ids={entity.pairedConnectedResources || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasGovernance) && hasGovernance && (
                <ViewerSectionCard id="section-governance" title="Factions & Societies">
                    <div className="space-y-3">
                        <LinksDisplay label="Common in Political Groups" ids={entity.commonInPoliticalGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Common in Organizations" ids={entity.commonInOtherGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Common in Religious Groups" ids={entity.commonInReligiousGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Common in Magical Groups" ids={entity.commonInMagicGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Common in Scientific Groups" ids={entity.commonInTechGroups || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasLinks) && hasLinks && (
                <ViewerSectionCard id="section-links" title="Evolution, Habitat & Connections">
                    <div className="space-y-3">
                        <LinksDisplay label="Related Species" ids={entity.relatedRaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Evolved Into" ids={entity.evolvedIntoRaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Evolved From" ids={entity.evolvedFromRaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Notable Characters" ids={memberIds} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Inhabited Locations" ids={entity.pairedConnectedPlaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Common Occupations / Classes" ids={entity.commonProfessions || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affected by Boons" ids={entity.pairedConditionsPositive || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affected by Afflictions" ids={entity.pairedConditionsNegative || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affected by Other Conditions" ids={entity.pairedConditionsOther || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Lore Notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Events" ids={entity.connectedEvents || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}
        </div>
    );
};
