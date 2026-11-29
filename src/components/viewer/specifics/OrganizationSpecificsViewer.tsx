import React, { useMemo } from 'react';
import { Organization, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay } from '../../ui';
import { useTheme } from '../../../theme';
import { Crown, Scroll, Castle, ShieldCheck } from 'lucide-react';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { useWorldStore } from '../../../store/useWorldStore';
import { isFieldVisible, shouldHideEmptyFields, hasAnyContent } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Organization;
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
        return raw
            .split('\n')
            .map(line => line.trim())
            .filter(Boolean)
            .map(line => {
                const clean = line.replace(/^[•\-\*]\s*/, '');
                const parts = clean.split(/:\s*(.+)/);
                return {
                    name: parts[0]?.trim() || clean,
                    note: parts[1]?.trim() || '',
                };
            });
    }
    return [];
};

const StructuredListDisplay: React.FC<{
    items: { name: string; note?: string }[];
    icon: React.ComponentType<{ size?: number; className?: string }>;
    isRoyal: boolean;
}> = ({ items, icon: Icon, isRoyal }) => {
    return (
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
                        isRoyal ? 'bg-[#70121e]/10 text-[#70121e]' : 'bg-amber-400/10 text-amber-400'
                    }`}>
                        <Icon size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="font-bold leading-snug">{item.name}</div>
                        {item.note && (
                            <div className={`text-xs mt-1 leading-relaxed italic opacity-85 ${
                                isRoyal ? 'text-[#5c2a12]' : 'text-slate-400'
                            }`}>
                                {item.note}
                            </div>
                        )}
                    </div>
                </li>
            ))}
        </ul>
    );
};

export const OrganizationSpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate, backlinks }) => {
    const { t, themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';

    const world = useWorldStore(state => state.world);
    const hideEmpty = shouldHideEmptyFields(world, entity);
    const show = (fieldKey: string) => isFieldVisible(world, 'organization', fieldKey);

    const hierarchyRanks = useMemo(() => parseTraitList(entity.hierarchyRanks), [entity.hierarchyRanks]);
    const coreTenets = useMemo(() => parseTraitList(entity.coreTenets), [entity.coreTenets]);
    const factionAssets = useMemo(() => parseTraitList(entity.factionAssets), [entity.factionAssets]);
    const entryRequirements = useMemo(() => parseTraitList(entity.entryRequirements), [entity.entryRequirements]);

    const hasIdentity = (show('mottoOrCreed') && hasAnyContent(entity.mottoOrCreed, entity.uniformAndSymbols, entity.fundingAndResources)) ||
        (show('publicVsSecretAgenda') && hasAnyContent(entity.publicVsSecretAgenda)) ||
        (show('entryRequirements') && entryRequirements.length > 0);
    const hasGovernance = hasAnyContent(
        entity.leaders, entity.succedingOtherGroup, entity.preceedingOtherGroup, entity.headquarters, entity.governLocations,
        entity.pairedConnectedPolGroups, entity.pairedAllyPolGroups, entity.pairedEnemyPolGroups,
        entity.pairedConnectedOtherGroups, entity.pairedAllyOtherGroups, entity.pairedEnemyOtherGroups,
        entity.pairedConnectedReligiousGroups, entity.pairedAllyReligiousGroups, entity.pairedEnemyReligiousGroups,
        entity.pairedConnectedMagicalGroups, entity.pairedAllyMagicalGroups, entity.pairedEnemyMagicalGroups,
        entity.pairedConnectedTechGroups, entity.pairedAllyTechGroups, entity.pairedEnemyTechGroups
    );

    return (
        <div className="space-y-8">
            {hasIdentity && (
                <ViewerSectionCard id="section-identity" title="Identity, Symbols & Agenda">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
                        {show('mottoOrCreed') && <FieldRow label="Motto / Oath" value={entity.mottoOrCreed} />}
                        {show('mottoOrCreed') && <FieldRow label="Uniform & Symbols" value={entity.uniformAndSymbols} />}
                        {show('mottoOrCreed') && <FieldRow label="Funding & Sustenance" value={entity.fundingAndResources} />}
                        {show('publicVsSecretAgenda') && <FieldRow label="Public Face vs. Secret Agenda" value={entity.publicVsSecretAgenda} />}
                    </div>
                    {show('entryRequirements') && entryRequirements.length > 0 && (
                        <div className={hasAnyContent(entity.mottoOrCreed, entity.uniformAndSymbols, entity.fundingAndResources, entity.publicVsSecretAgenda) ? 'mt-4 pt-4 border-t border-current/10' : ''}>
                            <span className="text-xs font-black uppercase tracking-wider opacity-70 block mb-2">Entry Requirements & Initiation</span>
                            <StructuredListDisplay items={entryRequirements} icon={ShieldCheck} isRoyal={isRoyal} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {hasGovernance && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Governance</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <FieldRow label="Leading Figures (legacy)" value={entity.leaders} />
                    <div className="col-span-full mt-4 space-y-4 border-t border-slate-800/60 pt-4">
                        <LinksDisplay label="Succeeding Organizations/Other groups" ids={entity.succedingOtherGroup || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Preceding Organizations/Other groups" ids={entity.preceedingOtherGroup || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Headquarters" ids={entity.headquarters || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Ruled/Influenced Locations" ids={entity.governLocations || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Ideologies/Political groups" ids={entity.pairedConnectedPolGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Allied Ideologies/Political groups" ids={entity.pairedAllyPolGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Enemy Ideologies/Political groups" ids={entity.pairedEnemyPolGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Organizations/Other groups" ids={entity.pairedConnectedOtherGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Allied Organizations/Other groups" ids={entity.pairedAllyOtherGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Enemy Organizations/Other groups" ids={entity.pairedEnemyOtherGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Teachings/Religious groups" ids={entity.pairedConnectedReligiousGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Allied Teachings/Religious groups" ids={entity.pairedAllyReligiousGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Enemy Teachings/Religious groups" ids={entity.pairedEnemyReligiousGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Schools of Magic/Magical groups" ids={entity.pairedConnectedMagicalGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Allied Schools of Magic/Magical groups" ids={entity.pairedAllyMagicalGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Enemy Schools of Magic/Magical groups" ids={entity.pairedEnemyMagicalGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Sciences/Technological groups" ids={entity.pairedConnectedTechGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Allied Sciences/Technological groups" ids={entity.pairedAllyTechGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Enemy Sciences/Technological groups" ids={entity.pairedEnemyTechGroups || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}

            {show('hierarchyRanks') && hierarchyRanks.length > 0 && (
                <ViewerSectionCard id="section-hierarchy" title="Hierarchy & Leadership Ranks" badgeText={`${hierarchyRanks.length}`}>
                    <StructuredListDisplay items={hierarchyRanks} icon={Crown} isRoyal={isRoyal} />
                </ViewerSectionCard>
            )}

            {show('coreTenets') && coreTenets.length > 0 && (
                <ViewerSectionCard id="section-tenets" title="Core Tenets & Doctrine" badgeText={`${coreTenets.length}`}>
                    <StructuredListDisplay items={coreTenets} icon={Scroll} isRoyal={isRoyal} />
                </ViewerSectionCard>
            )}

            {show('factionAssets') && factionAssets.length > 0 && (
                <ViewerSectionCard id="section-assets" title="Faction Assets & Strongholds" badgeText={`${factionAssets.length}`}>
                    <StructuredListDisplay items={factionAssets} icon={Castle} isRoyal={isRoyal} />
                </ViewerSectionCard>
            )}

            {hasAnyContent(entity.creationTime, entity.endTIme, entity.population, entity.groupType, entity.localLanguages, entity.pairedConnectedMyths) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Vital Records</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <FieldRow label="Date of creation" value={entity.creationTime} />
                    <FieldRow label="Date of end" value={entity.endTIme} />
                    <FieldRow label="Member count" value={entity.population} />
                    <FieldRow label="Type of group" value={entity.groupType} />
                    {hasAnyContent(entity.localLanguages, entity.pairedConnectedMyths) && (
                        <div className="col-span-full mt-4 space-y-4 border-t border-slate-800/60 pt-4">
                            <LinksDisplay label="Used Languages" ids={entity.localLanguages || []} all={allEntities} onNav={onNavigate} />
                            <LinksDisplay label="Connected to Myths, legends and stories" ids={entity.pairedConnectedMyths || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </div>
            </div>
            )}

            {hasAnyContent(
                entity.followerName, entity.followers, entity.leadingCharacters,
                entity.connectedRaces, entity.pairedConnectedNotes, entity.connectedLocations,
                entity.connectedEvents, entity.pairedConnectionCharacter, entity.pairedBelongingCharacter,
                entity.pairedConnectedProfessions, entity.pairedConditions
            ) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Connections</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <FieldRow label="Name for members/followers" value={entity.followerName} />
                    <FieldRow label="Follower/Subject count" value={entity.followers} />
                    <div className="col-span-full mt-2 space-y-4">
                        <LinksDisplay label="Leading Figures" ids={entity.leadingCharacters || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Common Species/Races/Flora/Fauna" ids={entity.connectedRaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Locations" ids={entity.connectedLocations || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Events" ids={entity.connectedEvents || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Characters" ids={entity.pairedConnectionCharacter || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Prominent Members" ids={entity.pairedBelongingCharacter || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Occupations/Classes" ids={entity.pairedConnectedProfessions || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Afflictions/Boons/Conditions" ids={entity.pairedConditions || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}

            {hasAnyContent(entity.localCurrencies, entity.pairedConnectedResources, entity.pairedConnectedItems) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Inventory & Resources</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <div className="col-span-full mt-2 space-y-4">
                        <LinksDisplay label="Used Currencies" ids={entity.localCurrencies || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Important Resources/Materials" ids={entity.pairedConnectedResources || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected to Items" ids={entity.pairedConnectedItems || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}

            {entity.traditions && (
                <ViewerSectionCard id="section-traditions" title="Traditions & Customs">
                    <p className={`${t.typography.body} whitespace-pre-wrap leading-relaxed`}>{entity.traditions}</p>
                </ViewerSectionCard>
            )}

            {hasAnyContent(entity.pairedConnectedCultures) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Cultural Connections</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <div className="col-span-full mt-2">
                        <LinksDisplay label="Connected to Cultures/Art" ids={entity.pairedConnectedCultures || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}

            {hasAnyContent(entity.pairedAllyCharacter, entity.pairedEnemyCharacter) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Interpersonal Web</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <div className="col-span-full mt-2 space-y-4">
                        <LinksDisplay label="Prominent Allies" ids={entity.pairedAllyCharacter || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Prominent Enemies" ids={entity.pairedEnemyCharacter || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}

            {hasAnyContent(entity.pairedSkills) && (
            <div className={`${t.card.base} p-8 rounded-2xl`}>
                <h3 className={`text-xs font-black uppercase mb-6 tracking-widest ${t.colors.textAccent}`}>Stats & Knowledge</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <div className="col-span-full mt-2 space-y-4">
                        <LinksDisplay label="Connected to Skills/Spells/Other" ids={entity.pairedSkills || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </div>
            </div>
            )}
        </div>
    );
};
