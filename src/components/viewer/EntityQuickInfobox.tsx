import React from 'react';
import { EntityType, WorldEntity } from '../../types';
import { TYPE_LABELS } from '../../constants';
import { NexusImage } from '../ui/NexusImage';

interface EntityQuickInfoboxProps {
    entity: WorldEntity;
    parentEntity?: WorldEntity;
    themeId: string;
    onNavigate: (id: string) => void;
}

function getSpecificVitals(entity: WorldEntity): Array<{ label: string; value: string }> {
    const e = entity as any;
    const rows: Array<{ label: string; value?: string }> = [];

    switch (entity.type) {
        case 'location':
            rows.push(
                { label: 'Location Type', value: e.locationType },
                { label: 'Threat Level', value: e.threatLevel },
                { label: 'Population', value: e.population },
                { label: 'Size', value: e.size },
            );
            break;
        case 'organization':
            rows.push(
                { label: 'Group Type', value: e.groupType },
                { label: 'Motto', value: e.mottoOrCreed },
                { label: 'Members', value: e.population },
                { label: 'Founded', value: e.creationTime },
            );
            break;
        case 'political':
            rows.push(
                { label: 'Government', value: e.formGovernment },
                { label: 'Motto', value: e.mottoOrCreed },
                { label: 'Members', value: e.population },
                { label: 'Founded', value: e.creationTime },
            );
            break;
        case 'religious':
            rows.push(
                { label: 'Form', value: e.formReligion },
                { label: 'Type', value: e.typeReligion },
                { label: 'Creed', value: e.mottoOrCreed },
                { label: 'Founded', value: e.creationTime },
            );
            break;
        case 'tech':
        case 'science':
            rows.push(
                { label: 'Tech Tier', value: e.techTier },
                { label: 'Availability', value: e.availability },
                { label: 'Power Source', value: e.powerSource },
                { label: 'Inventor', value: e.inventorOrOrigin },
                { label: 'Type', value: e.typeTech },
            );
            break;
        case 'magic':
            rows.push(
                { label: 'Magic Source', value: e.magicSource },
                { label: 'Casting Medium', value: e.castingMedium },
                { label: 'Type', value: e.typeMagic },
                { label: 'Schools', value: e.formMagic },
            );
            break;
        case 'item':
            rows.push(
                { label: 'Rarity', value: e.itemRarity },
                { label: 'Category', value: e.itemType },
                { label: 'Origin', value: e.itemOrigin },
                { label: 'Weight & Size', value: e.weightAndSize },
            );
            break;
        case 'ability':
            rows.push(
                { label: 'School', value: e.spellSchool },
                { label: 'Casting Time', value: e.castingTime },
                { label: 'Range', value: e.spellRange },
                { label: 'Cost', value: e.manaOrCost },
                { label: 'Effect Scale', value: e.damageOrEffectScale },
            );
            break;
        case 'species':
            rows.push(
                { label: 'Being Type', value: e.beingType },
                { label: 'Sapience', value: e.sentience },
                { label: 'Social Structure', value: e.socialStructure },
                { label: 'Diet', value: e.dietAndMetabolism },
            );
            break;
        case 'event':
            rows.push(
                { label: 'Event Type', value: e.eventType },
                { label: 'Start Date', value: e.startDate },
                { label: 'End Date', value: e.endDate },
            );
            break;
        case 'culture':
            rows.push(
                { label: 'Culture Type', value: e.typeCulture },
                { label: 'Population', value: e.population },
                { label: 'Origin', value: e.creationTime },
            );
            break;
        case 'occupation':
            rows.push(
                { label: 'Category', value: e.professionType },
                { label: 'Entry', value: e.entryRequirements },
            );
            break;
        case 'condition':
            rows.push(
                { label: 'Type', value: e.conditionType },
                { label: 'Severity', value: e.severityTier },
                { label: 'Duration', value: e.duration },
            );
            break;
        case 'resource':
            rows.push(
                { label: 'Type', value: e.resourceType },
                { label: 'Rarity', value: e.rarity },
                { label: 'Biomes', value: e.biomeType },
            );
            break;
        case 'language':
            rows.push(
                { label: 'Script', value: e.writingSystem },
                { label: 'Status', value: e.languageStatus },
                { label: 'Speakers', value: e.speakerCount },
            );
            break;
        case 'currency':
            rows.push(
                { label: 'Backing', value: e.backingAndValue },
                { label: 'Issuer', value: e.issuingAuthority },
            );
            break;
        case 'chapter':
            rows.push(
                { label: 'Arc / Act', value: e.arcOrAct },
                { label: 'Status', value: e.chapterStatus },
                { label: 'POV', value: e.povCharacter },
            );
            break;
        case 'note':
            rows.push(
                { label: 'Category', value: e.noteCategory },
                { label: 'Canon Status', value: e.canonStatus },
            );
            break;
        case 'myth':
            rows.push(
                { label: 'Theme', value: e.moralOrTheme },
                { label: 'Symbolism', value: e.symbolism },
            );
            break;
        default:
            break;
    }

    return rows.filter((r): r is { label: string; value: string } => Boolean(r.value && String(r.value).trim()));
}

export const EntityQuickInfobox: React.FC<EntityQuickInfoboxProps> = ({ entity, parentEntity, themeId, onNavigate }) => {
    const isRoyal = themeId === 'royal-codex';
    const specificRows = getSpecificVitals(entity);

    const containerCls = isRoyal
        ? 'bg-gradient-to-b from-[#4a0d1b] via-[#300611] to-[#1b0207] text-[#fff8e7] border-2 border-[#c8a96e] rounded-2xl p-6 shadow-2xl space-y-4'
        : 'bg-slate-900/50 backdrop-blur-md p-6 rounded-[2rem] border border-slate-800 h-fit sticky top-10 space-y-5 text-slate-200 shadow-2xl';

    const insetCls = isRoyal
        ? 'bg-black/25 rounded-xl border border-[#c8a96e]/30 px-3.5 py-2 shadow-inner [&>*:last-child]:border-b-0'
        : 'bg-slate-950/45 rounded-xl border border-slate-800/70 px-3.5 py-2 [&>*:last-child]:border-b-0';

    const rowBorder = isRoyal ? 'border-b border-[#c8a96e]/20' : 'border-b border-slate-800/70';
    const labelCls = isRoyal
        ? 'text-[10px] font-serif font-bold uppercase tracking-wider text-[#c8a96e] shrink-0'
        : 'text-[10px] font-bold uppercase tracking-wider text-slate-400 shrink-0';
    const valCls = isRoyal
        ? 'text-xs text-[#fff8e7] font-medium text-right break-words min-w-0'
        : 'text-xs text-slate-200 font-medium text-right break-words min-w-0';

    return (
        <div className={containerCls}>
            {entity.imageUri && (
                <div className={`w-full aspect-square rounded-xl overflow-hidden shadow-xl border ${isRoyal ? 'border-[#c8a96e]/60' : 'border-slate-700/60'}`}>
                    <NexusImage src={entity.imageUri} className="w-full h-full object-cover" containerClassName="w-full h-full" />
                </div>
            )}

            <div className={`text-center border-b pb-3 ${isRoyal ? 'border-[#c8a96e]/30' : 'border-slate-800/70'}`}>
                <span className={`text-[9px] font-black uppercase tracking-[0.25em] ${isRoyal ? 'text-[#e6c687]' : 'text-[#fef08a]'}`}>
                    Record Vitals
                </span>
                <h3 className={`font-serif font-black text-base uppercase mt-1 break-words ${isRoyal ? 'text-[#fff8e7]' : 'text-white'}`}>
                    {entity.name}
                </h3>
            </div>

            <div className={`${insetCls} text-xs`}>
                <div className={`flex items-baseline justify-between gap-3 py-2 ${rowBorder}`}>
                    <span className={labelCls}>Type</span>
                    <span className={valCls}>{TYPE_LABELS[entity.type as EntityType] || entity.type}</span>
                </div>

                {specificRows.map(row => (
                    <div key={row.label} className={`flex items-baseline justify-between gap-3 py-2 ${rowBorder}`}>
                        <span className={labelCls}>{row.label}</span>
                        <span className={valCls}>{row.value}</span>
                    </div>
                ))}

                {parentEntity && (
                    <div className={`flex items-baseline justify-between gap-3 py-2 ${rowBorder}`}>
                        <span className={labelCls}>Hierarchy</span>
                        <button
                            type="button"
                            onClick={() => onNavigate(parentEntity.id)}
                            className={`font-bold hover:underline text-right cursor-pointer text-xs ${isRoyal ? 'text-[#fef08a] hover:text-white' : 'text-amber-300 hover:text-amber-200'}`}
                            title={`Navigate to ${parentEntity.name}`}
                        >
                            {parentEntity.name}
                        </button>
                    </div>
                )}

                {entity.tags && entity.tags.length > 0 && (
                    <div className={`flex items-baseline justify-between gap-3 py-2 ${rowBorder}`}>
                        <span className={labelCls}>Tags</span>
                        <span className={`${valCls} opacity-85`}>{entity.tags.slice(0, 5).join(', ')}</span>
                    </div>
                )}
            </div>
        </div>
    );
};
