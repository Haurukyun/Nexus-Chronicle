import React, { useMemo } from 'react';
import { Ability, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay } from '../../ui';
import { useTheme } from '../../../theme';
import { Sparkles, Clock, Target, Layers, BookOpen } from 'lucide-react';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { hasAnyContent } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Ability;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

const parseTraitList = (raw: string | undefined): { name: string; note?: string }[] => {
    if (!raw || !raw.trim()) return [];
    try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
            return parsed.map((item: any) => {
                if (typeof item === 'string') return { name: item };
                return { name: item.name || item.title || '', note: item.note || '' };
            }).filter(i => i.name.trim());
        }
    } catch {
        return raw.split('\n').map(l => l.trim()).filter(Boolean).map(l => ({
            name: l.replace(/^[•\-\*]\s*/, ''),
        }));
    }
    return [];
};

const StructuredListDisplay: React.FC<{
    items: { name: string; note?: string }[];
    icon: React.ComponentType<{ size?: number; className?: string }>;
    isRoyal: boolean;
}> = ({ items, icon: Icon, isRoyal }) => (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item, idx) => (
            <li
                key={idx}
                className={`flex items-start gap-3 p-3 rounded-xl border text-sm transition-all ${
                    isRoyal
                        ? 'bg-[#f7f0e1]/90 border-[#c8a96e]/50 text-[#2b1810]'
                        : 'bg-black/10 border-white/10 text-inherit'
                }`}
            >
                <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${isRoyal ? 'bg-[#c8a96e]/20' : 'bg-white/5'}`}>
                    <Icon size={12} className={isRoyal ? 'text-[#70121e]' : 'text-yellow-400'} />
                </div>
                <div className="min-w-0">
                    <p className="font-semibold leading-snug break-words">{item.name}</p>
                    {item.note && (
                        <p className={`text-xs mt-0.5 leading-relaxed break-words ${isRoyal ? 'text-[#2b1810]/60' : 'opacity-60'}`}>{item.note}</p>
                    )}
                </div>
            </li>
        ))}
    </ul>
);

/** Compact stat chip used in the profile header. */
const StatChip: React.FC<{ icon: React.ComponentType<{ size?: number; className?: string }>; label: string; value: string; isRoyal: boolean }> = ({ icon: Icon, label, value, isRoyal }) => (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm ${
        isRoyal ? 'bg-[#fbf8ef] border-[#c8a96e]/50 text-[#2b1810]' : 'bg-black/10 border-white/10 text-inherit'
    }`}>
        <div className={`shrink-0 ${isRoyal ? 'text-[#70121e]' : 'text-yellow-400'}`}><Icon size={13} /></div>
        <div>
            <span className={`text-[9px] font-black uppercase tracking-widest block ${isRoyal ? 'text-[#70121e]' : 'text-yellow-400'}`}>{label}</span>
            <span className="font-bold text-xs">{value}</span>
        </div>
    </div>
);

export const AbilitySpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate, backlinks }) => {
    const { t, themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';

    const traits = useMemo(() => parseTraitList(entity.traits), [entity.traits]);

    const hasProfile = entity.spellSchool || entity.spellComponents || entity.castingTime || entity.spellRange || entity.spellDuration || entity.manaOrCost || entity.damageOrEffectScale;

    return (
        <div className="space-y-8">

            {/* ── Spell / Skill Profile header ────────────────────────── */}
            {hasProfile && (
                <div className={`${t.card.panel} p-6 rounded-2xl`}>
                    <h3 className={`text-xs font-black uppercase mb-4 tracking-widest ${t.colors.textAccent}`}>Spell / Skill Profile</h3>

                    {/* School tag */}
                    {entity.spellSchool && (
                        <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-black uppercase tracking-widest mb-4 ${
                            isRoyal
                                ? 'bg-[#70121e]/10 border-[#c8a96e]/60 text-[#70121e]'
                                : 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400'
                        }`}>
                            <BookOpen size={11} />
                            {entity.spellSchool}
                        </div>
                    )}

                    {/* Stat chips row */}
                    <div className="flex flex-wrap gap-2">
                        {entity.castingTime && (
                            <StatChip icon={Clock} label="Casting Time" value={entity.castingTime} isRoyal={isRoyal} />
                        )}
                        {entity.spellRange && (
                            <StatChip icon={Target} label="Range" value={entity.spellRange} isRoyal={isRoyal} />
                        )}
                        {entity.spellDuration && (
                            <StatChip icon={Layers} label="Duration" value={entity.spellDuration} isRoyal={isRoyal} />
                        )}
                        {entity.manaOrCost && (
                            <StatChip icon={Clock} label="Cost" value={entity.manaOrCost} isRoyal={isRoyal} />
                        )}
                        {entity.damageOrEffectScale && (
                            <StatChip icon={Sparkles} label="Effect Scale" value={entity.damageOrEffectScale} isRoyal={isRoyal} />
                        )}
                    </div>

                    {/* Components */}
                    {entity.spellComponents && (
                        <div className={`mt-4 text-sm ${t.typography.body}`}>
                            <span className={`text-[9px] font-black uppercase tracking-widest mr-2 ${isRoyal ? 'text-[#70121e]' : 'text-yellow-400'}`}>Components:</span>
                            {entity.spellComponents}
                        </div>
                    )}
                </div>
            )}

            {/* ── Stats & Knowledge ───────────────────────────────────── */}
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Stats &amp; Knowledge</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <FieldRow label="Stats/Attributes required" value={entity.statsListRequired} />
                    <FieldRow label="Stats/Attributes provided" value={entity.statsListProvided} />
                    <FieldRow label="Complexity to use" value={entity.levelSkill} />
                    <div className="col-span-full mt-4 space-y-4 border-t border-slate-800/60 pt-4">
                        <LinksDisplay label="Related Skills/Spells/Other" ids={entity.pairedSkills || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Prerequisites Skills/Spells/Other" ids={entity.prerequisiteSkills || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Required by Skills/Spells/Other" ids={entity.postrequisiteSkills || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Items capable of using this Skills/Spells/Other" ids={entity.pairedItemsUsing || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Characters" ids={entity.pairedCharacterSkills || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Locations/Geography" ids={entity.pairedLocationsSkills || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Species/Races/Flora/Fauna" ids={entity.pairedRacesSkills || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Skills/Other connected to Events" ids={entity.pairedEventSkills || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Spells connected to Events" ids={entity.pairedEventSpells || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Organizations/Other groups" ids={entity.pairedOtherGroupsSkills || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>

            {/* ── Traits & Effects (structured list) ─────────────────── */}
            {traits.length > 0 && (
                <ViewerSectionCard id="section-traits" title="Unique / Defining Features & Effects" badgeText={`${traits.length}`}>
                    <StructuredListDisplay items={traits} icon={Sparkles} isRoyal={isRoyal} />
                </ViewerSectionCard>
            )}
            {/* Fallback: render plain text traits if not JSON */}
            {!traits.length && entity.traits && (
                <div className={`${t.card.panel} p-10 rounded-[2rem] mb-12`}>
                    <h3 className={`text-2xl font-serif font-bold ${t.colors.textHeading} mb-6 tracking-tight`}>Unique/Defining Features</h3>
                    <p className={`${t.typography.body} whitespace-pre-wrap`}>{entity.traits}</p>
                </div>
            )}

            {/* ── Vital Records ───────────────────────────────────────── */}
            {hasAnyContent(entity.typeSkill, entity.pairedMyths) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Vital Records</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <FieldRow label="Type" value={entity.typeSkill} />
                    <div className="col-span-full mt-4 space-y-4 border-t border-slate-800/60 pt-4">
                        <LinksDisplay label="Connected to Myths/Legends/Stories" ids={entity.pairedMyths || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}

            {/* ── Inventory & Resources ───────────────────────────────── */}
            {hasAnyContent(
                entity.pairedItemsCommon, entity.pairedItemsRequire, entity.pairedItemsCreate,
                entity.pairedResourcesRequire, entity.pairedResourcesCreate
            ) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Inventory &amp; Resources</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <div className="col-span-full mt-2 space-y-4">
                        <LinksDisplay label="Commonly used with Items" ids={entity.pairedItemsCommon || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Required Items" ids={entity.pairedItemsRequire || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Created Items" ids={entity.pairedItemsCreate || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Required Resources/Materials" ids={entity.pairedResourcesRequire || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Created Resources/Materials" ids={entity.pairedResourcesCreate || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}

            {/* ── Connections ─────────────────────────────────────────── */}
            {hasAnyContent(
                entity.pairedConnectedProfessions, entity.pairedConditionsPositive,
                entity.pairedConditionsNegative, entity.pairedConditionsOther, entity.pairedConnectedNotes
            ) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Connections</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <div className="col-span-full mt-2 space-y-4">
                        <LinksDisplay label="Commonly used by Occupations/Classes" ids={entity.pairedConnectedProfessions || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Causing following Boons" ids={entity.pairedConditionsPositive || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Causing following Afflictions" ids={entity.pairedConditionsNegative || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Causing following Other conditions" ids={entity.pairedConditionsOther || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}

            {/* ── Traditions ──────────────────────────────────────────── */}
            {entity.traditions && (
                <div className={`${t.card.panel} p-10 rounded-[2rem] mb-12`}>
                    <h3 className={`text-2xl font-serif font-bold ${t.colors.textHeading} mb-6 tracking-tight`}>Traditions &amp; Lore</h3>
                    <p className={`${t.typography.body} whitespace-pre-wrap`}>{entity.traditions}</p>
                </div>
            )}
            {hasAnyContent(entity.relatedCultures) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Traditions &amp; Customs</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <div className="col-span-full mt-2">
                        <LinksDisplay label="Connected to Cultures/Art" ids={entity.relatedCultures || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}

            {/* ── Governance ──────────────────────────────────────────── */}
            {hasAnyContent(
                entity.pairedPoliticalGroupsSkills, entity.pairedReligiousGroupsSkills,
                entity.pairedMagicGroupsSkills, entity.pairedTechGroupsSkills
            ) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Governance</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <div className="col-span-full mt-2 space-y-4">
                        <LinksDisplay label="Connected to Ideologies/Political groups" ids={entity.pairedPoliticalGroupsSkills || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Teachings/Religious groups" ids={entity.pairedReligiousGroupsSkills || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Schools of Magic/Magical groups" ids={entity.pairedMagicGroupsSkills || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Sciences/Technological groups" ids={entity.pairedTechGroupsSkills || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}
        </div>
    );
};
