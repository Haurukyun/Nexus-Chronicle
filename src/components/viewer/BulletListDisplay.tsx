import React, { useMemo } from 'react';
import { parseTraitList } from '../../utils/traitListUtils';
import { useTheme } from '../../theme';

interface BulletListDisplayProps {
    raw: string | undefined;
}

/**
 * Renders structured JSON trait arrays or delimited plain text as clean, non-bold bullet points.
 */
export const BulletListDisplay: React.FC<BulletListDisplayProps> = ({ raw }) => {
    const { themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';
    const list = useMemo(() => parseTraitList(raw), [raw]);

    if (list.length === 0) return null;

    return (
        <ul className="space-y-2">
            {list.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-base font-serif leading-relaxed">
                    <span className={`${isRoyal ? 'text-[#70121e]' : 'text-amber-500'} select-none shrink-0 font-bold`}>•</span>
                    <div className="flex-1 min-w-0 break-words">
                        <span>{item.name}</span>
                        {item.note && (
                            <span className={`italic text-sm ml-2 ${isRoyal ? 'text-[#5c2a12]/85' : 'opacity-75'}`}>
                                — {item.note}
                            </span>
                        )}
                    </div>
                </li>
            ))}
        </ul>
    );
};
