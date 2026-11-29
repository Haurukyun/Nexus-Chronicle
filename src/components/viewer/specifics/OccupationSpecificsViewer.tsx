import React from 'react';
import { Occupation, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay } from '../../ui';
import { useTheme } from '../../../theme';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { hasAnyContent } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Occupation;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const OccupationSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate, backlinks }) => {
    const { t, themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';

    return (
        <div className="space-y-6">
            {/* Overview card */}
            <ViewerSectionCard id="section-specifics" title="Overview">
                {entity.description ? (
                    <div className={`text-sm leading-relaxed mb-4 ${isRoyal ? 'text-[#2b1810] font-serif' : ''}`}>
                        {entity.description}
                    </div>
                ) : null}
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1 ${entity.description ? 'border-t border-current/10 pt-4 mt-2' : ''}`}>
                    <FieldRow label="Titles & Ranks" value={entity.titles} />
                    <FieldRow label="Occupation Type" value={entity.professionType} />
                </div>
                <div className="mt-4 space-y-3 border-t border-current/10 pt-4">
                    <LinksDisplay label="Related Occupations / Classes" ids={entity.relatedProfessions || []} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Characters of this Occupation" ids={[...new Set([...(entity.pairedCharacter || []), ...(backlinks?.practitioners || [])])]} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Common Species / Races / Flora / Fauna" ids={entity.commonRaces || []} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Connected Lore Notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Connected Locations" ids={entity.connectedLocations || []} all={allEntities} onNav={onNavigate} />
                </div>
            </ViewerSectionCard>

            {entity.features && (
                <ViewerSectionCard title="Prominent Features">
                    <p className={`${t.typography.body} whitespace-pre-wrap leading-relaxed`}>{entity.features}</p>
                </ViewerSectionCard>
            )}

            {entity.traditions && (
                <ViewerSectionCard title="Traditions & Customs">
                    <p className={`${t.typography.body} whitespace-pre-wrap leading-relaxed`}>{entity.traditions}</p>
                </ViewerSectionCard>
            )}

            {hasAnyContent(
                entity.pairedUsedSkills, entity.statsList,
                entity.pairedConnectedSkills, entity.pairedMyths,
                entity.localLanguages, entity.relatedCultures
            ) && (
            <ViewerSectionCard title="Stats & Knowledge">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                    <FieldRow label="Commonly used Skills / Spells" value={entity.pairedUsedSkills} />
                    <FieldRow label="Stats / Attributes" value={entity.statsList} />
                    <div className="col-span-full mt-4 space-y-3 border-t border-current/10 pt-4">
                        <LinksDisplay label="Connected to Skills / Spells" ids={entity.pairedConnectedSkills || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Myths / Legends / Stories" ids={entity.pairedMyths || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Languages" ids={entity.localLanguages || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Cultures / Art" ids={entity.relatedCultures || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </ViewerSectionCard>
            )}

            {hasAnyContent(
                entity.pairedUsedItems, entity.usedResources,
                entity.producedResources, entity.pairedConnectedItems
            ) && (
            <ViewerSectionCard title="Inventory & Resources">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                    <FieldRow label="Commonly used Items" value={entity.pairedUsedItems} />
                </div>
                <div className="mt-4 space-y-3 border-t border-current/10 pt-4">
                    <LinksDisplay label="Used Resources / Materials" ids={entity.usedResources || []} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Produced Resources / Materials" ids={entity.producedResources || []} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Connected Items" ids={entity.pairedConnectedItems || []} all={allEntities} onNav={onNavigate} />
                </div>
            </ViewerSectionCard>
            )}

            {hasAnyContent(
                entity.pairedConnectedPolGroups, entity.pairedConnectedReligiousGroups,
                entity.pairedConnectedOtherGroups, entity.pairedConnectedMagicGroups,
                entity.pairedConnectedTechGroups
            ) && (
            <ViewerSectionCard title="Governance & Groups">
                <div className="space-y-3">
                    <LinksDisplay label="Political Groups / Ideologies" ids={entity.pairedConnectedPolGroups || []} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Religious / Teaching Groups" ids={entity.pairedConnectedReligiousGroups || []} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Organizations / Other Groups" ids={entity.pairedConnectedOtherGroups || []} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Schools of Magic / Magical Groups" ids={entity.pairedConnectedMagicGroups || []} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Sciences / Technological Groups" ids={entity.pairedConnectedTechGroups || []} all={allEntities} onNav={onNavigate} />
                </div>
            </ViewerSectionCard>
            )}
        </div>
    );
};
