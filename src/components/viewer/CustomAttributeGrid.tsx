import React from 'react';
import { WorldData, WorldEntity } from '../../types';
import { getAttributeType, parseBooleanValue, parseMeterValue } from '../../utils/customAttributeUtils';
import { useTheme } from '../../theme';

interface CustomAttributeGridProps {
    entries: Array<[string, string]>;
    entity: WorldEntity;
    world?: WorldData;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    columns?: 1 | 2;
}

export const CustomAttributeGrid: React.FC<CustomAttributeGridProps> = ({
    entries,
    entity,
    world,
    allEntities,
    onNavigate,
    columns = 2
}) => {
    const { themeId, layoutMode } = useTheme();
    const isRoyal = themeId === 'royal-codex';
    const isWiki = layoutMode === 'wiki' || themeId === 'wiki';
    const isVoyager = themeId === 'grand-voyager';

    if (entries.length === 0) return null;

    const renderValue = (key: string, value: string) => {
        const attrType = getAttributeType(entity, world, key);

        if (attrType === 'boolean') {
            const yes = parseBooleanValue(value);
            return (
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border ${
                    yes
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-600 dark:text-emerald-400'
                        : 'bg-black/10 border-current/15 opacity-60'
                }`}>
                    {yes ? '✓ Yes' : '✗ No'}
                </span>
            );
        }

        if (attrType === 'tag') {
            const tags = (value || '—').split(',').map(s => s.trim()).filter(Boolean);
            return (
                <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag, idx) => (
                        <span
                            key={idx}
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                                isRoyal
                                    ? 'bg-[#70121e]/10 border-[#70121e]/30 text-[#70121e]'
                                    : isVoyager
                                        ? 'bg-[#2dd4bf]/15 border-[#2dd4bf]/40 text-[#2dd4bf]'
                                        : 'bg-amber-500/15 border-amber-500/30 text-amber-600 dark:text-amber-400'
                            }`}
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            );
        }

        if (attrType === 'number') {
            const meter = parseMeterValue(value);
            if (meter) {
                return (
                    <div className="flex-1 min-w-[100px] max-w-[180px] space-y-1">
                        <span className="text-sm font-medium">{value}</span>
                        <div className="w-full h-1.5 rounded-full bg-black/15 dark:bg-black/50 overflow-hidden">
                            <div
                                className={`h-full rounded-full ${isRoyal ? 'bg-[#70121e]' : isVoyager ? 'bg-[#2dd4bf]' : 'bg-amber-400'}`}
                                style={{ width: `${meter.percent}%` }}
                            />
                        </div>
                    </div>
                );
            }
        }

        if (value && value.includes('[[')) {
            const parts = value.split(/(\[\[[^\]]+\]\])/g);
            return (
                <span className="text-sm font-medium min-w-0 break-words">
                    {parts.map((part, idx) => {
                        const match = part.match(/^\[\[([^\]]+)\]\]$/);
                        if (match) {
                            const target = allEntities.find(e => e.name.toLowerCase() === match[1].trim().toLowerCase());
                            if (target) {
                                return (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => onNavigate(target.id)}
                                        className={`font-bold hover:underline cursor-pointer ${
                                            isRoyal ? 'text-[#70121e]' : isWiki ? 'text-[#b91c1c]' : isVoyager ? 'text-[#2dd4bf]' : 'text-[#fef08a]'
                                        }`}
                                    >
                                        {target.name}
                                    </button>
                                );
                            }
                            return <span key={idx} className="opacity-70">{match[1]}</span>;
                        }
                        return <React.Fragment key={idx}>{part}</React.Fragment>;
                    })}
                </span>
            );
        }

        return (
            <span className={`text-sm font-medium min-w-0 break-words ${
                isRoyal ? 'text-[#3d271d]' : isWiki ? 'text-[#2b1810]' : isVoyager ? 'text-[#f5e9d0]' : 'text-slate-200'
            }`}>
                {value || '—'}
            </span>
        );
    };

    const gridCls = columns === 2 ? 'grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2' : 'grid grid-cols-1 gap-y-2';

    return (
        <div className={gridCls}>
            {entries.map(([key, value]) => {
                const note = entity.customAttributeNotes?.[key];
                return (
                    <div
                        key={key}
                        title={note || undefined}
                        className={`flex items-baseline gap-2.5 pb-1.5 border-b ${
                            isRoyal ? 'border-[#c8a96e]/20' : 'border-current/10'
                        }`}
                    >
                        <span className={`font-bold text-sm shrink-0 ${
                            isRoyal ? 'text-[#2b1810]' : isWiki ? 'text-[#2b1810]' : isVoyager ? 'text-[#2dd4bf]' : 'text-slate-300'
                        }`}>
                            {key}:
                        </span>
                        <div className="min-w-0 flex-1">
                            {renderValue(key, value)}
                            {note && (
                                <div className="text-xs opacity-60 mt-0.5">{note}</div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
