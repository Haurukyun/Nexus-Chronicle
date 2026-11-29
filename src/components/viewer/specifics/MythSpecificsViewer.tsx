import React from 'react';
import { Myth, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay, MarkdownRenderer } from '../../ui';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { BulletListDisplay } from '../BulletListDisplay';
import { useWorldStore } from '../../../store/useWorldStore';
import { hasAnyContent, isFieldVisible, shouldHideEmptyFields } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Myth;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const MythSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate }) => {
    const world = useWorldStore(state => state.world);
    const hideEmpty = shouldHideEmptyFields(world, entity);
    const show = (key: string) => isFieldVisible(world, 'myth', key);

    const hasMythCore = show('moralOrTheme') && hasAnyContent(entity.moralOrTheme, entity.historicalTruth, entity.symbolism, entity.culturalVariants);
    const hasTraditions = (show('traditions') && hasAnyContent(entity.traditions)) || hasAnyContent(entity.pairedOtherMyths, entity.pairedCultures);
    const hasLinks = hasAnyContent(
        entity.pairedConnectedNotes, entity.pairedConnectedCharacter, entity.pairedConnectedLocations,
        entity.pairedEvents, entity.pairedConnectedRaces, entity.pairedProfessions, entity.pairedConditions
    );
    const hasGovernance = hasAnyContent(
        entity.pairedConnectedPolGroups, entity.pairedConnectedOtherGroups,
        entity.pairedConnectedRelGroups, entity.pairedConnectedMagicGroups, entity.pairedConnectedTechGroups
    );
    const hasMechanics = hasAnyContent(entity.pairedSkills);
    const hasEconomy = hasAnyContent(entity.pairedItems, entity.pairedResources);

    return (
        <div className="space-y-6">
            {hasMythCore && (
                <ViewerSectionCard id="section-profile" title="Mythology, Truth & Symbolism">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                        <FieldRow label="Moral / Central Theme" value={entity.moralOrTheme} />
                        <FieldRow label="Symbolism & Omens" value={entity.symbolism} />
                        <FieldRow label="Historical Truth" value={entity.historicalTruth} fullWidth />
                    </div>
                    {hasAnyContent(entity.culturalVariants) && (
                        <div className="mt-4 border-t border-current/10 pt-4">
                            <h4 className="text-xs font-black uppercase tracking-wider opacity-70 mb-2">Cultural Variants &amp; Retellings</h4>
                            <BulletListDisplay raw={entity.culturalVariants} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasTraditions) && hasTraditions && (
                <ViewerSectionCard id="section-traditions" title="Traditions & Cultural Retellings">
                    {show('traditions') && hasAnyContent(entity.traditions) && (
                        <div className="mb-4">
                            <MarkdownRenderer content={entity.traditions!} allEntities={allEntities} onNavigate={onNavigate} />
                        </div>
                    )}
                    {hasAnyContent(entity.pairedOtherMyths, entity.pairedCultures) && (
                        <div className={`space-y-3 ${show('traditions') && hasAnyContent(entity.traditions) ? 'border-t border-current/10 pt-4' : ''}`}>
                            <LinksDisplay label="Connected Myths & Legends" ids={entity.pairedOtherMyths || []} all={allEntities} onNav={onNavigate} />
                            <LinksDisplay label="Connected Cultures / Art" ids={entity.pairedCultures || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasLinks) && hasLinks && (
                <ViewerSectionCard id="section-links" title="Figures, Places & Events">
                    <div className="space-y-3">
                        <LinksDisplay label="Connected Characters" ids={entity.pairedConnectedCharacter || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Locations" ids={entity.pairedConnectedLocations || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Events" ids={entity.pairedEvents || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Species" ids={entity.pairedConnectedRaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Occupations" ids={entity.pairedProfessions || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Conditions / Boons" ids={entity.pairedConditions || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Lore Notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasMechanics) && hasMechanics && (
                <ViewerSectionCard id="section-mechanics" title="Skills & Spells">
                    <LinksDisplay label="Connected Skills / Spells" ids={entity.pairedSkills || []} all={allEntities} onNav={onNavigate} />
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasEconomy) && hasEconomy && (
                <ViewerSectionCard id="section-economy" title="Relics, Items & Resources">
                    <div className="space-y-3">
                        <LinksDisplay label="Connected Items" ids={entity.pairedItems || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Resources / Materials" ids={entity.pairedResources || []} all={allEntities} onNav={onNavigate} />
                    </div>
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
        </div>
    );
};
