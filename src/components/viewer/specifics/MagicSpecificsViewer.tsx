import React from 'react';
import { Magic, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay, MarkdownRenderer } from '../../ui';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { BulletListDisplay } from '../BulletListDisplay';
import { useWorldStore } from '../../../store/useWorldStore';
import { hasAnyContent, isFieldVisible, shouldHideEmptyFields } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Magic;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const MagicSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate }) => {
    const world = useWorldStore(state => state.world);
    const hideEmpty = shouldHideEmptyFields(world, entity);
    const show = (key: string) => isFieldVisible(world, 'magic', key);

    const hasProfile = hasAnyContent(
        entity.magicSource, entity.castingMedium,
        entity.typeMagic, entity.formMagic, entity.creationTime, entity.endTIme,
        entity.leaders, entity.followerName, entity.users, entity.followers,
        entity.localLanguages, entity.pairedConnectedMyths
    );
    const hasLawsAndCosts = show('coreLawsAndRules') && hasAnyContent(entity.coreLawsAndRules, entity.costsAndBacklash, entity.signatureTechniques);
    const hasTraditions = (show('traditions') && hasAnyContent(entity.traditions)) || hasAnyContent(entity.pairedConnectedCultures);
    const hasMechanics = hasAnyContent(entity.pairedSkills, entity.pairedSpells);
    const hasEconomy = hasAnyContent(entity.pairedItems, entity.pairedConnectedResources, entity.pairedConnectedItems);
    const hasGovernance = hasAnyContent(
        entity.succedingMagicGroup, entity.preceedingMagicGroup, entity.headquarters, entity.governLocations,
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
                <ViewerSectionCard id="section-profile" title="Arcane System & Vital Records">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                        {show('magicSource') && <FieldRow label="Magic Source" value={entity.magicSource} />}
                        {show('magicSource') && <FieldRow label="Casting Medium" value={entity.castingMedium} />}
                        <FieldRow label="Type" value={entity.typeMagic} />
                        <FieldRow label="General Schools" value={entity.formMagic} />
                        <FieldRow label="Date of Origin" value={entity.creationTime} />
                        <FieldRow label="Date of End" value={entity.endTIme} />
                        <FieldRow label="Leading Figures" value={entity.leaders} />
                        <FieldRow label="Practitioner Title" value={entity.followerName} />
                        <FieldRow label="User Count" value={entity.users} />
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

            {(!hideEmpty || hasLawsAndCosts) && hasLawsAndCosts && (
                <ViewerSectionCard id="section-laws" title="Core Laws, Costs & Signature Techniques">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {hasAnyContent(entity.coreLawsAndRules) && (
                            <div>
                                <h4 className="text-xs font-black uppercase tracking-wider opacity-70 mb-2">Core Laws &amp; Rules</h4>
                                <BulletListDisplay raw={entity.coreLawsAndRules} />
                            </div>
                        )}
                        {hasAnyContent(entity.costsAndBacklash) && (
                            <div>
                                <h4 className="text-xs font-black uppercase tracking-wider opacity-70 mb-2">Costs &amp; Backlash</h4>
                                <BulletListDisplay raw={entity.costsAndBacklash} />
                            </div>
                        )}
                        {hasAnyContent(entity.signatureTechniques) && (
                            <div>
                                <h4 className="text-xs font-black uppercase tracking-wider opacity-70 mb-2">Signature Techniques</h4>
                                <BulletListDisplay raw={entity.signatureTechniques} />
                            </div>
                        )}
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasMechanics) && hasMechanics && (
                <ViewerSectionCard id="section-mechanics" title="Spells, Skills & Teachings">
                    <div className="space-y-3">
                        <LinksDisplay label="Related Spells / Abilities" ids={entity.pairedSpells || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Skills / Spells" ids={entity.pairedSkills || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasTraditions) && hasTraditions && (
                <ViewerSectionCard id="section-traditions" title="Traditions & Customs">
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

            {(!hideEmpty || hasEconomy) && hasEconomy && (
                <ViewerSectionCard id="section-economy" title="Foci, Items & Reagents">
                    <div className="space-y-3">
                        <LinksDisplay label="Important Items" ids={entity.pairedItems || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Items" ids={entity.pairedConnectedItems || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Important Resources / Materials" ids={entity.pairedConnectedResources || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasLinks) && hasLinks && (
                <ViewerSectionCard id="section-links" title="Practitioners, Allies & Connections">
                    <div className="space-y-3">
                        <LinksDisplay label="Leading Figures" ids={entity.leadingCharacters || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Magic / Spell Users" ids={entity.pairedCharacter || []} all={allEntities} onNav={onNavigate} />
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
                <ViewerSectionCard id="section-governance" title="Circles, Territory & Factions">
                    <div className="space-y-3">
                        <LinksDisplay label="Headquarters" ids={entity.headquarters || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Ruled / Influenced Locations" ids={entity.governLocations || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Preceding Magical Groups" ids={entity.preceedingMagicGroup || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Succeeding Magical Groups" ids={entity.succedingMagicGroup || []} all={allEntities} onNav={onNavigate} />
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
