import React from 'react';
import { History, CalendarDays } from 'lucide-react';
import { Event, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay } from '../../ui';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { BulletListDisplay } from '../BulletListDisplay';
import { useTheme } from '../../../theme';
import { useWorldStore } from '../../../store/useWorldStore';
import { extractYear, findEraForYear } from '../../../utils/timelineUtils';
import { hasAnyContent, isFieldVisible, shouldHideEmptyFields } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Event;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const EventSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate }) => {
    const { themeId } = useTheme();
    const focusTimelineEvent = useWorldStore(state => state.focusTimelineEvent);
    const world = useWorldStore(state => state.world);
    const calendar = world.timelineCalendar;
    const eras = world.timelineEras;
    const hideEmpty = shouldHideEmptyFields(world, entity);
    const show = (key: string) => isFieldVisible(world, 'event', key);

    const isWiki = themeId === 'wiki';
    const isRoyal = themeId === 'royal-codex';
    const isVoyager = themeId === 'grand-voyager';

    const hasTimelineDate = !!(entity.startDate || entity.date);
    const startYr = extractYear(entity.startDate || entity.date);
    const endYr = extractYear(entity.endDate);
    const isSpan = hasTimelineDate && endYr !== null && endYr !== startYr;
    const eraMatch = startYr !== null ? findEraForYear(startYr, eras || []) : null;

    const timelineBannerCls = isVoyager
        ? 'bg-[#180c04]/80 border-[#2dd4bf]/40 text-[#f0dca8] shadow-[0_4px_24px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(45,212,191,0.15)]'
        : isRoyal
        ? 'bg-[#fbf7eb] border-2 border-[#c8a96e]/70 text-[#2b1810] shadow-md font-serif'
        : isWiki
        ? 'bg-[#fdfcf9] border border-[#d4c8af] text-[#2b1810] shadow-sm'
        : 'bg-slate-950/70 border border-[#fef08a]/30 text-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(254,240,138,0.1)]';

    const actionBtnCls = isVoyager
        ? 'bg-[#2dd4bf]/20 border-[#2dd4bf]/50 text-[#2dd4bf] hover:bg-[#2dd4bf]/35 hover:scale-105 active:scale-95 shadow-[0_0_12px_rgba(45,212,191,0.2)]'
        : isRoyal
        ? 'bg-[#70121e] border-[#70121e] text-[#fff8e7] hover:bg-[#881337] hover:scale-105 active:scale-95 shadow-md'
        : isWiki
        ? 'bg-red-700 border-red-700 text-white hover:bg-red-800 hover:scale-105 active:scale-95 shadow-sm'
        : 'bg-[#fef08a]/20 border-[#fef08a]/50 text-[#fef08a] hover:bg-[#fef08a]/35 hover:scale-105 active:scale-95 shadow-[0_0_14px_rgba(254,240,138,0.25)]';

    const hasProfile = hasAnyContent(entity.eventType, entity.startDate, entity.endDate, entity.participants, entity.pairedMyths, entity.catalyst, entity.outcome, entity.casualtiesAndImpact, entity.keyBeats);
    const hasLinks = hasAnyContent(
        entity.pairedCharacter, entity.pairedLocations, entity.pairedEvents,
        entity.pairedConnectedNotes, entity.pairedConditionsPositive,
        entity.pairedConditionsNegative, entity.pairedConditionsOther, entity.pairedRaces
    );
    const hasTraditions = hasAnyContent(entity.relatedCultures);
    const hasEconomy = hasAnyContent(entity.pairedItems);
    const hasGovernance = hasAnyContent(
        entity.connectedPolitical, entity.connectedOtherGroups,
        entity.connectedReligious, entity.connectedMagical, entity.connectedTech
    );
    const hasMechanics = hasAnyContent(entity.pairedSkills, entity.pairedSpells);

    return (
        <div className="space-y-6">
            {hasTimelineDate && (
                <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border backdrop-blur-xl transition-all ${timelineBannerCls}`}>
                    <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                            isVoyager ? 'bg-[#2dd4bf]/15 border-[#2dd4bf]/40 text-[#2dd4bf]'
                            : isRoyal ? 'bg-[#70121e]/15 border-[#70121e]/40 text-[#70121e]'
                            : isWiki ? 'bg-red-700/10 border-red-700/30 text-red-700'
                            : 'bg-[#fef08a]/15 border-[#fef08a]/40 text-[#fef08a]'
                        }`}>
                            <History size={18} />
                        </div>
                        <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs font-bold uppercase tracking-wider">Historical Chronicle Record</span>
                                {eraMatch && (
                                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-white/10 border border-current/20">
                                        {eraMatch.name}
                                    </span>
                                )}
                            </div>
                            <p className="text-[11px] opacity-75 mt-0.5 font-mono">
                                {isSpan
                                    ? `Yr ${startYr} — ${endYr} (${(endYr! - startYr!)} yr span)`
                                    : startYr !== null
                                    ? `Yr ${startYr} · Point in Time`
                                    : entity.startDate || entity.date}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 flex-wrap">
                        <button
                            onClick={() => focusTimelineEvent(entity.id, 'chronos')}
                            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${actionBtnCls}`}
                            title="Jump to this event on the Chronos Timeline and open its inspector"
                        >
                            <History size={13} />
                            <span>View on Timeline</span>
                        </button>

                        {calendar && (
                            <button
                                onClick={() => focusTimelineEvent(entity.id, 'annual')}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-current/30 text-[11px] font-bold uppercase tracking-wider hover:bg-white/10 hover:border-current/60 hover:scale-105 active:scale-95 transition-all cursor-pointer opacity-80 hover:opacity-100"
                                title={`Open Annual Calendar for Year ${startYr ?? ''}`}
                            >
                                <CalendarDays size={13} />
                                <span>Annual Calendar</span>
                            </button>
                        )}
                    </div>
                </div>
            )}

            {(!hideEmpty || hasProfile) && hasProfile && (
                <ViewerSectionCard id="section-profile" title="Chronicle & Vital Records">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                        <FieldRow label="Event Type" value={entity.eventType} />
                        <FieldRow label="Participants" value={entity.participants} />
                        <FieldRow label="Start Date" value={entity.startDate} />
                        <FieldRow label="End Date" value={entity.endDate} />
                        {show('catalyst') && (
                            <>
                                <FieldRow label="Inciting Catalyst" value={entity.catalyst} />
                                <FieldRow label="Outcome / Resolution" value={entity.outcome} />
                                <FieldRow label="Casualties & Aftermath" value={entity.casualtiesAndImpact} fullWidth />
                            </>
                        )}
                    </div>
                    {show('catalyst') && hasAnyContent(entity.keyBeats) && (
                        <div className="mt-4 border-t border-current/10 pt-4">
                            <h4 className="text-xs font-black uppercase tracking-wider opacity-70 mb-2">Key Turning Points / Scene Beats</h4>
                            <BulletListDisplay raw={entity.keyBeats} />
                        </div>
                    )}
                    {hasAnyContent(entity.pairedMyths) && (
                        <div className="mt-4 border-t border-current/10 pt-4">
                            <LinksDisplay label="Connected Myths & Legends" ids={entity.pairedMyths || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasLinks) && hasLinks && (
                <ViewerSectionCard id="section-links" title="Actors, Locations & Impact">
                    <div className="space-y-3">
                        <LinksDisplay label="Prominent Actors" ids={entity.pairedCharacter || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Locations" ids={entity.pairedLocations || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affected Species" ids={entity.pairedRaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Events" ids={entity.pairedEvents || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Lore Notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Boons" ids={entity.pairedConditionsPositive || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Afflictions" ids={entity.pairedConditionsNegative || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Other Conditions" ids={entity.pairedConditionsOther || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasTraditions) && hasTraditions && (
                <ViewerSectionCard id="section-traditions" title="Cultural Connections">
                    <LinksDisplay label="Connected Cultures / Art" ids={entity.relatedCultures || []} all={allEntities} onNav={onNavigate} />
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasGovernance) && hasGovernance && (
                <ViewerSectionCard id="section-governance" title="Involved Factions & Groups">
                    <div className="space-y-3">
                        <LinksDisplay label="Political Groups" ids={entity.connectedPolitical || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Organizations" ids={entity.connectedOtherGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Religious Groups" ids={entity.connectedReligious || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Magical Groups" ids={entity.connectedMagical || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Scientific / Tech Groups" ids={entity.connectedTech || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasMechanics) && hasMechanics && (
                <ViewerSectionCard id="section-mechanics" title="Skills & Spells">
                    <div className="space-y-3">
                        <LinksDisplay label="Connected Skills" ids={entity.pairedSkills || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Spells" ids={entity.pairedSpells || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasEconomy) && hasEconomy && (
                <ViewerSectionCard id="section-economy" title="Artifacts & Items">
                    <LinksDisplay label="Connected Items" ids={entity.pairedItems || []} all={allEntities} onNav={onNavigate} />
                </ViewerSectionCard>
            )}
        </div>
    );
};
