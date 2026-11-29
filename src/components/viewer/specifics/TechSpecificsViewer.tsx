import React from 'react';
import { Tech, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay, MarkdownRenderer } from '../../ui';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { BulletListDisplay } from '../BulletListDisplay';
import { useWorldStore } from '../../../store/useWorldStore';
import { hasAnyContent, isFieldVisible, shouldHideEmptyFields } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Tech;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const TechSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate }) => {
    const world = useWorldStore(state => state.world);
    const hideEmpty = shouldHideEmptyFields(world, entity);
    const show = (key: string) => isFieldVisible(world, 'tech', key);

    const hasProfile = hasAnyContent(
        entity.techTier, entity.availability, entity.powerSource, entity.inventorOrOrigin,
        entity.typeTech, entity.formTech, entity.creationTime, entity.endTIme,
        entity.leaders, entity.population, entity.followerName, entity.followers,
        entity.localLanguages, entity.pairedConnectedMyths
    );
    const hasCapabilities = show('capabilities') && hasAnyContent(entity.capabilities, entity.limitationsAndFlaws);
    const hasTraditions = (show('traditions') && hasAnyContent(entity.traditions)) || hasAnyContent(entity.pairedConnectedCultures);
    const hasMechanics = hasAnyContent(entity.pairedSkills, entity.pairedTech);
    const hasEconomy = hasAnyContent(entity.pairedConnectedResources, entity.pairedConnectedItems);
    const hasGovernance = hasAnyContent(
        entity.succedingTechGroup, entity.preceedingTechGroup, entity.headquarters, entity.governLocations,
        entity.pairedConnectedPolGroups, entity.pairedAllyPolGroups, entity.pairedEnemyPolGroups,
        entity.pairedConnectedOtherGroups, entity.pairedAllyOtherGroups, entity.pairedEnemyOtherGroups,
        entity.pairedConnectedReligiousGroups, entity.pairedAllyReligiousGroups, entity.pairedEnemyReligiousGroups,
        entity.pairedConnectedMagicalGroups, entity.pairedAllyMagicalGroups, entity.pairedEnemyMagicalGroups,
        entity.pairedConnectedTechGroups, entity.pairedAllyTechGroups, entity.pairedEnemyTechGroups
    );
    const hasLinks = hasAnyContent(
        entity.pairedCharacter, entity.leadingCharacters, entity.pairedBelongingCharacter,
        entity.pairedConnectionCharacter, entity.pairedAllyCharacter, entity.pairedEnemyCharacter,
        entity.pairedConditions, entity.connectedRaces, entity.pairedConnectedNotes,
        entity.connectedLocations, entity.connectedEvents, entity.pairedConnectedProfessions
    );

    return (
        <div className="space-y-6">
            {(!hideEmpty || hasProfile) && hasProfile && (
                <ViewerSectionCard id="section-profile" title="Technical & Vital Records">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                        {show('techTier') && <FieldRow label="Tech Tier" value={entity.techTier} />}
                        {show('techTier') && <FieldRow label="Availability" value={entity.availability} />}
                        {show('techTier') && <FieldRow label="Power Source" value={entity.powerSource} />}
                        {show('techTier') && <FieldRow label="Inventor / Origin" value={entity.inventorOrOrigin} />}
                        <FieldRow label="Type" value={entity.typeTech} />
                        <FieldRow label="Scientific Branches" value={entity.formTech} />
                        <FieldRow label="Date of Creation" value={entity.creationTime} />
                        <FieldRow label="Date of End" value={entity.endTIme} />
                        <FieldRow label="Leading Figures" value={entity.leaders} />
                        <FieldRow label="Member / User Count" value={entity.population} />
                        <FieldRow label="Practitioner Title" value={entity.followerName} />
                        <FieldRow label="Follower Count" value={entity.followers} />
                    </div>
                    {hasAnyContent(entity.localLanguages, entity.pairedConnectedMyths) && (
                        <div className="mt-4 space-y-3 border-t border-current/10 pt-4">
                            <LinksDisplay label="Common Languages" ids={entity.localLanguages || []} all={allEntities} onNav={onNavigate} />
                            <LinksDisplay label="Connected Myths & Legends" ids={entity.pairedConnectedMyths || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasCapabilities) && hasCapabilities && (
                <ViewerSectionCard id="section-capabilities" title="Capabilities & Limitations">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {hasAnyContent(entity.capabilities) && (
                            <div>
                                <h4 className="text-xs font-black uppercase tracking-wider opacity-70 mb-2">Capabilities &amp; Key Specs</h4>
                                <BulletListDisplay raw={entity.capabilities} />
                            </div>
                        )}
                        {hasAnyContent(entity.limitationsAndFlaws) && (
                            <div>
                                <h4 className="text-xs font-black uppercase tracking-wider opacity-70 mb-2">Limitations &amp; Failure Modes</h4>
                                <BulletListDisplay raw={entity.limitationsAndFlaws} />
                            </div>
                        )}
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasMechanics) && hasMechanics && (
                <ViewerSectionCard id="section-mechanics" title="Related Technologies & Skills">
                    <div className="space-y-3">
                        <LinksDisplay label="Related Technologies / Sciences" ids={entity.pairedTech || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Skills / Spells" ids={entity.pairedSkills || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasEconomy) && hasEconomy && (
                <ViewerSectionCard id="section-economy" title="Materials & Hardware">
                    <div className="space-y-3">
                        <LinksDisplay label="Important Resources / Materials" ids={entity.pairedConnectedResources || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Items" ids={entity.pairedConnectedItems || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasTraditions) && hasTraditions && (
                <ViewerSectionCard id="section-traditions" title="Engineering Traditions & Usage">
                    {show('traditions') && hasAnyContent(entity.traditions) && (
                        <div className="mb-4">
                            <MarkdownRenderer content={entity.traditions!} allEntities={allEntities} onNavigate={onNavigate} />
                        </div>
                    )}
                    {hasAnyContent(entity.pairedConnectedCultures) && (
                        <div className={show('traditions') && hasAnyContent(entity.traditions) ? 'border-t border-current/10 pt-4' : ''}>
                            <LinksDisplay label="Connected Cultures / Art" ids={entity.pairedConnectedCultures || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasLinks) && hasLinks && (
                <ViewerSectionCard id="section-links" title="Users, Creators & Connections">
                    <div className="space-y-3">
                        <LinksDisplay label="Leading Figures" ids={entity.leadingCharacters || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Technology / Science Users" ids={entity.pairedCharacter || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Prominent Members" ids={entity.pairedBelongingCharacter || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Characters" ids={entity.pairedConnectionCharacter || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Prominent Allies" ids={entity.pairedAllyCharacter || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Prominent Enemies" ids={entity.pairedEnemyCharacter || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Locations" ids={entity.connectedLocations || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Events" ids={entity.connectedEvents || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Common Species" ids={entity.connectedRaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Occupations" ids={entity.pairedConnectedProfessions || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Conditions" ids={entity.pairedConditions || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Lore Notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasGovernance) && hasGovernance && (
                <ViewerSectionCard id="section-governance" title="Institutions, Labs & Factions">
                    <div className="space-y-3">
                        <LinksDisplay label="Headquarters" ids={entity.headquarters || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Ruled / Influenced Locations" ids={entity.governLocations || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Preceding Scientific Groups" ids={entity.preceedingTechGroup || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Succeeding Scientific Groups" ids={entity.succedingTechGroup || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Political Groups" ids={entity.pairedConnectedPolGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Allied Political Groups" ids={entity.pairedAllyPolGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Enemy Political Groups" ids={entity.pairedEnemyPolGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Organizations" ids={entity.pairedConnectedOtherGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Allied Organizations" ids={entity.pairedAllyOtherGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Enemy Organizations" ids={entity.pairedEnemyOtherGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Religious Groups" ids={entity.pairedConnectedReligiousGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Allied Religious Groups" ids={entity.pairedAllyReligiousGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Enemy Religious Groups" ids={entity.pairedEnemyReligiousGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Magical Groups" ids={entity.pairedConnectedMagicalGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Allied Magical Groups" ids={entity.pairedAllyMagicalGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Enemy Magical Groups" ids={entity.pairedEnemyMagicalGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Scientific Groups" ids={entity.pairedConnectedTechGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Allied Scientific Groups" ids={entity.pairedAllyTechGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Enemy Scientific Groups" ids={entity.pairedEnemyTechGroups || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}
        </div>
    );
};
