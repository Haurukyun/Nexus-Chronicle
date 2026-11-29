import React, { useMemo } from 'react';
import { Item, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay } from '../../ui';
import { useTheme } from '../../../theme';
import { Sparkles, Lock } from 'lucide-react';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { hasAnyContent } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Item;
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
                <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
                    isRoyal ? 'bg-[#c8a96e]/20' : 'bg-white/5'
                }`}>
                    <Icon size={12} className={isRoyal ? 'text-[#70121e]' : 'text-yellow-400'} />
                </div>
                <div className="min-w-0">
                    <p className="font-semibold leading-snug break-words">{item.name}</p>
                    {item.note && (
                        <p className={`text-xs mt-0.5 leading-relaxed break-words ${
                            isRoyal ? 'text-[#2b1810]/60' : 'opacity-60'
                        }`}>{item.note}</p>
                    )}
                </div>
            </li>
        ))}
    </ul>
);

/** Renders a compact chip. */
const Chip: React.FC<{ label: string; value: string; isRoyal: boolean; accent?: boolean }> = ({ label, value, isRoyal, accent }) => (
    <div className={`flex flex-col items-center px-4 py-2.5 rounded-xl border text-center min-w-0 ${
        accent
            ? isRoyal
                ? 'bg-[#70121e]/10 border-[#c8a96e]/60'
                : 'bg-yellow-500/10 border-yellow-500/30'
            : isRoyal
                ? 'bg-[#fbf8ef] border-[#c8a96e]/40'
                : 'bg-black/10 border-white/10'
    }`}>
        <span className={`text-[9px] font-black uppercase tracking-widest mb-0.5 ${
            isRoyal ? 'text-[#70121e]' : 'text-yellow-400'
        }`}>{label}</span>
        <span className={`text-xs font-bold leading-tight break-words ${
            isRoyal ? 'text-[#2b1810]' : 'text-inherit'
        }`}>{value}</span>
    </div>
);

export const ItemSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate, backlinks }) => {
    const { t, themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';

    const features = useMemo(() => parseTraitList(entity.features), [entity.features]);

    // ── Rarity colour accent ──────────────────────────────────────────────
    const rarityColor: Record<string, string> = {
        Common: isRoyal ? 'bg-[#c8a96e]/10 text-[#5a4a2a] border-[#c8a96e]/30' : 'bg-slate-500/10 text-slate-400 border-slate-500/30',
        Uncommon: isRoyal ? 'bg-green-900/10 text-green-700 border-green-700/30' : 'bg-green-500/10 text-green-400 border-green-500/30',
        Rare: isRoyal ? 'bg-blue-900/10 text-blue-700 border-blue-700/30' : 'bg-blue-500/10 text-blue-400 border-blue-500/30',
        'Very Rare': isRoyal ? 'bg-purple-900/10 text-purple-700 border-purple-700/30' : 'bg-purple-500/10 text-purple-400 border-purple-500/30',
        Legendary: isRoyal ? 'bg-orange-900/10 text-orange-700 border-orange-700/30' : 'bg-orange-500/10 text-orange-400 border-orange-500/30',
        Artifact: isRoyal ? 'bg-[#70121e]/10 text-[#70121e] border-[#c8a96e]/50' : 'bg-red-500/10 text-red-400 border-red-500/30',
        Unique: isRoyal ? 'bg-yellow-900/10 text-yellow-700 border-yellow-700/30' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
        Cursed: isRoyal ? 'bg-red-900/10 text-red-700 border-red-700/30' : 'bg-red-800/10 text-red-400 border-red-700/30',
    };
    const rarityClass = entity.itemRarity
        ? (rarityColor[entity.itemRarity] ?? (isRoyal ? 'bg-[#fbf8ef] text-[#2b1810] border-[#c8a96e]/40' : 'bg-black/10 text-inherit border-white/10'))
        : '';

    return (
        <div className="space-y-8">
            {/* ── Item Vitals header ──────────────────────────────────── */}
            {(entity.itemRarity || entity.itemType || entity.itemOrigin || entity.weightAndSize || entity.attunementRequired) && (
                <div className={`${t.card.panel} p-6 rounded-2xl`}>
                    <h3 className={`text-xs font-black uppercase mb-4 tracking-widest ${t.colors.textAccent}`}>Item Vitals</h3>
                    <div className="flex flex-wrap gap-3">
                        {entity.itemRarity && (
                            <div className={`flex flex-col items-center px-4 py-2.5 rounded-xl border text-center ${rarityClass}`}>
                                <span className="text-[9px] font-black uppercase tracking-widest mb-0.5 opacity-70">Rarity</span>
                                <span className="text-xs font-bold">{entity.itemRarity}</span>
                            </div>
                        )}
                        {entity.itemType && (
                            <Chip label="Type" value={entity.itemType} isRoyal={isRoyal} />
                        )}
                        {entity.itemOrigin && (
                            <Chip label="Origin" value={entity.itemOrigin} isRoyal={isRoyal} />
                        )}
                        {entity.weightAndSize && (
                            <Chip label="Weight & Size" value={entity.weightAndSize} isRoyal={isRoyal} />
                        )}
                        {entity.attunementRequired && (
                            <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold ${
                                isRoyal
                                    ? 'bg-[#70121e]/10 border-[#c8a96e]/60 text-[#70121e]'
                                    : 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400'
                            }`}>
                                <Lock size={12} />
                                Requires Attunement
                            </div>
                        )}
                    </div>
                    {entity.attunementNotes && (
                        <p className={`mt-3 text-sm leading-relaxed ${t.typography.body}`}>{entity.attunementNotes}</p>
                    )}
                </div>
            )}

            {/* ── Prominent Features (structured) ────────────────────── */}
            {features.length > 0 && (
                <ViewerSectionCard id="section-features" title="Notable Properties & Features" badgeText={`${features.length}`}>
                    <StructuredListDisplay items={features} icon={Sparkles} isRoyal={isRoyal} />
                </ViewerSectionCard>
            )}

            {/* ── Governance ──────────────────────────────────────────── */}
            {hasAnyContent(
                entity.pairedMagic, entity.pairedConnectedPolGroups, entity.pairedConnectedOtherGroups,
                entity.pairedConnectedRelGroups, entity.pairedConnectedMagicGroups, entity.pairedConnectedTechGroups
            ) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Governance</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <div className="col-span-full mt-4 space-y-4 border-t border-slate-800/60 pt-4">
                        <LinksDisplay label="Capable of utilizing Spells/Magic" ids={entity.pairedMagic || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Ideologies/Political groups" ids={entity.pairedConnectedPolGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Organizations/Other groups" ids={entity.pairedConnectedOtherGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Teachings/Religious groups" ids={entity.pairedConnectedRelGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Schools of Magic/Magical groups" ids={entity.pairedConnectedMagicGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Sciences/Technological groups" ids={entity.pairedConnectedTechGroups || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}

            {/* ── Inventory & Resources ───────────────────────────────── */}
            {hasAnyContent(
                entity.priceInCurrencies, entity.pairedCurrencies, entity.pairedItems,
                entity.pairedResourcesMade, entity.pairedResourcesProduced
            ) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Inventory &amp; Resources</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <FieldRow label="Cost in different Currencies" value={entity.priceInCurrencies} />
                    <div className="col-span-full mt-4 space-y-4 border-t border-slate-800/60 pt-4">
                        <LinksDisplay label="Connected to Currencies" ids={entity.pairedCurrencies || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Related to other Items" ids={entity.pairedItems || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Resources/Materials the Item is made of" ids={entity.pairedResourcesMade || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Resources/Materials the Item produces" ids={entity.pairedResourcesProduced || []} all={allEntities} onNav={onNavigate} />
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

            {/* ── Interpersonal Web ───────────────────────────────────── */}
            {hasAnyContent(entity.pairedEvents) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Interpersonal Web</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <div className="col-span-full mt-4 space-y-4 border-t border-slate-800/60 pt-4">
                        <LinksDisplay label="Involved in Events" ids={entity.pairedEvents || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}

            {/* ── Vital Records ───────────────────────────────────────── */}
            {hasAnyContent(entity.pairedMyths, entity.pairedSkillsUsing) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Vital Records</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <div className="col-span-full mt-4 space-y-4 border-t border-slate-800/60 pt-4">
                        <LinksDisplay label="Involved in Myths, legends and stories" ids={entity.pairedMyths || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Allows for usage of Skills/Spells/Other" ids={entity.pairedSkillsUsing || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}

            {/* ── Connections ─────────────────────────────────────────── */}
            {hasAnyContent(
                entity.pairedConditionsPositive, entity.pairedConditionsNegative, entity.pairedConditionsOther,
                entity.pairedConditionsAfflicting, entity.pairedConnectedNotes, entity.pairedConnectedCharacter,
                entity.pairedConnectedLocations, entity.pairedConnectedRaces, entity.pairedConnectedProfessions
            ) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Connections</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <div className="col-span-full mt-2 space-y-4">
                        <LinksDisplay label="Causing Boons" ids={entity.pairedConditionsPositive || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Causing Afflictions" ids={entity.pairedConditionsNegative || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Causing Other conditions" ids={entity.pairedConditionsOther || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Affected by Afflictions/Boons/Conditions" ids={entity.pairedConditionsAfflicting || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Characters" ids={entity.pairedConnectedCharacter || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Locations" ids={entity.pairedConnectedLocations || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Species/Races/Flora/Fauna" ids={entity.pairedConnectedRaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to by Occupations/Classes" ids={entity.pairedConnectedProfessions || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}

            {/* ── Stats & Knowledge ───────────────────────────────────── */}
            {hasAnyContent(
                entity.statsListRequired, entity.statsList,
                entity.pairedSkillsCommon, entity.pairedSkillsCreate, entity.pairedSkillsRequire
            ) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Stats &amp; Knowledge</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <FieldRow label="Stats/Attributes required" value={entity.statsListRequired} />
                    <FieldRow label="Stats/Attributes provided" value={entity.statsList} />
                    <div className="col-span-full mt-4 space-y-4 border-t border-slate-800/60 pt-4">
                        <LinksDisplay label="Commonly used with Skills/Spells/Other" ids={entity.pairedSkillsCommon || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Created by Skills/Spells/Other" ids={entity.pairedSkillsCreate || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Skills/Spells/Other requiring this Item" ids={entity.pairedSkillsRequire || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}
        </div>
    );
};
