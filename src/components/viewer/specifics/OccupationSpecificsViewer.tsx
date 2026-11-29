import React from 'react';
import { Occupation, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay, MarkdownRenderer } from '../../ui';
import { useTheme } from '../../../theme';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { BulletListDisplay } from '../BulletListDisplay';
import { useWorldStore } from '../../../store/useWorldStore';
import { hasAnyContent, isFieldVisible } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Occupation;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const OccupationSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate, backlinks }) => {
    const { t, themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const show = (key: string) => isFieldVisible(world, 'occupation', key);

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
                    {show('rankTiers') && (
                        <>
                            <FieldRow label="Entry Requirements" value={entity.entryRequirements} />
                            <FieldRow label="Compensation & Perks" value={entity.compensationAndPerks} />
                            <FieldRow label="Authority & Jurisdiction" value={entity.authorityAndJurisdiction} fullWidth />
                        </>
                    )}
                </div>
                <div className="mt-4 space-y-3 border-t border-current/10 pt-4">
                    <LinksDisplay label="Related Occupations / Classes" ids={entity.relatedProfessions || []} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Characters of this Occupation" ids={[...new Set([...(entity.pairedCharacter || []), ...(backlinks?.practitioners || [])])]} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Common Species / Races / Flora / Fauna" ids={entity.commonRaces || []} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Connected Lore Notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                    <LinksDisplay label="Connected Locations" ids={entity.connectedLocations || []} all={allEntities} onNav={onNavigate} />
                </div>
            </ViewerSectionCard>

            {show('rankTiers') && hasAnyContent(entity.rankTiers, entity.dailyDuties) && (
                <ViewerSectionCard id="section-career" title="Career Progression & Daily Duties">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {hasAnyContent(entity.rankTiers) && (
                            <div>
                                <h4 className="text-xs font-black uppercase tracking-wider opacity-70 mb-2">Career Rank Tiers</h4>
                                <BulletListDisplay raw={entity.rankTiers} />
                            </div>
                        )}
                        {hasAnyContent(entity.dailyDuties) && (
                            <div>
                                <h4 className="text-xs font-black uppercase tracking-wider opacity-70 mb-2">Daily Duties &amp; Responsibilities</h4>
                                <BulletListDisplay raw={entity.dailyDuties} />
                            </div>
                        )}
                    </div>
                </ViewerSectionCard>
            )}

            {entity.features && (
                <ViewerSectionCard title="Prominent Features">
                    <BulletListDisplay raw={entity.features} />
                </ViewerSectionCard>
            )}

            {entity.traditions && (
                <ViewerSectionCard title="Traditions & Customs">
                    <MarkdownRenderer content={entity.traditions} allEntities={allEntities} onNavigate={onNavigate} />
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
