import React, { useMemo, useState } from 'react';
import {
    Plus, Pencil, Trash2, Check, X, ArrowUp, ArrowDown,
    GripVertical, Sparkles, Hash
} from 'lucide-react';
import { EntityType, WorldEntity } from '../../types';

interface CustomAttributesEditorProps {
    attributes: Record<string, string>;
    onChange: (attrs: Record<string, string>) => void;
    themeId: string;
    entityType?: EntityType;
    allEntities?: WorldEntity[];
}

export const CustomAttributesEditor: React.FC<CustomAttributesEditorProps> = ({
    attributes,
    onChange,
    themeId,
    entityType,
    allEntities = []
}) => {
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [editKeyInput, setEditKeyInput] = useState('');
    const [editValueInput, setEditValueInput] = useState('');
    const [newKey, setNewKey] = useState('');
    const [newValue, setNewValue] = useState('');
    const [dragIndex, setDragIndex] = useState<number | null>(null);

    const isRoyal = themeId === 'royal-codex';
    const isWiki = themeId === 'wiki';
    const isVoyager = themeId === 'grand-voyager';

    const entries = useMemo(() => Object.entries(attributes || {}), [attributes]);

    // Collect existing custom attribute keys from the user's own Codex (100% local)
    // Prioritize keys used by entities of the same type, then other entities in the realm.
    const suggestedKeys = useMemo(() => {
        const existingSet = new Set(entries.map(([k]) => k.toLowerCase()));
        const sameTypeCounts = new Map<string, number>();
        const otherTypeCounts = new Map<string, number>();

        for (const ent of allEntities) {
            if (!ent.customAttributes) continue;
            const targetMap = ent.type === entityType ? sameTypeCounts : otherTypeCounts;
            for (const key of Object.keys(ent.customAttributes)) {
                const trimmed = key.trim();
                if (!trimmed || existingSet.has(trimmed.toLowerCase())) continue;
                targetMap.set(trimmed, (targetMap.get(trimmed) || 0) + 1);
            }
        }

        const sameTypeSorted = Array.from(sameTypeCounts.entries())
            .sort((a, b) => b[1] - a[1])
            .map(([k]) => k);

        const sameTypeLower = new Set(sameTypeSorted.map(k => k.toLowerCase()));
        const otherSorted = Array.from(otherTypeCounts.entries())
            .filter(([k]) => !sameTypeLower.has(k.toLowerCase()))
            .sort((a, b) => b[1] - a[1])
            .map(([k]) => k);

        return [...sameTypeSorted, ...otherSorted].slice(0, 12);
    }, [allEntities, entityType, entries]);

    const commitEntries = (nextEntries: Array<[string, string]>) => {
        const nextObj: Record<string, string> = {};
        for (const [k, v] of nextEntries) {
            nextObj[k] = v;
        }
        onChange(nextObj);
    };

    const handleStartEdit = (idx: number, key: string, value: string) => {
        setEditingIndex(idx);
        setEditKeyInput(key);
        setEditValueInput(value);
    };

    const handleSaveEdit = (idx: number) => {
        const trimmedKey = editKeyInput.trim();
        if (!trimmedKey) return;

        const nextEntries = entries.map((entry, i): [string, string] =>
            i === idx ? [trimmedKey, editValueInput] : entry
        );

        // Deduplicate if user renamed a key to match another existing key (keep the edited one)
        const deduped: Array<[string, string]> = [];
        const seen = new Set<string>();
        nextEntries.forEach(([k, v], i) => {
            if (i === idx) {
                deduped.push([k, v]);
                seen.add(k);
            } else if (k !== trimmedKey && !seen.has(k)) {
                deduped.push([k, v]);
                seen.add(k);
            }
        });

        commitEntries(deduped);
        setEditingIndex(null);
    };

    const handleCancelEdit = () => {
        setEditingIndex(null);
    };

    const handleDelete = (idx: number) => {
        if (editingIndex === idx) setEditingIndex(null);
        commitEntries(entries.filter((_, i) => i !== idx));
    };

    const handleMove = (idx: number, delta: -1 | 1) => {
        const targetIdx = idx + delta;
        if (targetIdx < 0 || targetIdx >= entries.length) return;
        const nextEntries = [...entries];
        const [moved] = nextEntries.splice(idx, 1);
        nextEntries.splice(targetIdx, 0, moved);
        commitEntries(nextEntries);
        if (editingIndex === idx) setEditingIndex(targetIdx);
    };

    const handleDrop = (targetIdx: number) => {
        if (dragIndex === null || dragIndex === targetIdx) {
            setDragIndex(null);
            return;
        }
        const nextEntries = [...entries];
        const [moved] = nextEntries.splice(dragIndex, 1);
        nextEntries.splice(targetIdx, 0, moved);
        commitEntries(nextEntries);
        setDragIndex(null);
    };

    const handleAddNew = (overrideKey?: string) => {
        const keyToAdd = (overrideKey ?? newKey).trim();
        if (!keyToAdd) return;
        const valToAdd = overrideKey !== undefined ? '' : newValue;

        const existingIdx = entries.findIndex(([k]) => k.toLowerCase() === keyToAdd.toLowerCase());
        if (existingIdx >= 0) {
            const nextEntries = entries.map((entry, i): [string, string] =>
                i === existingIdx ? [entry[0], valToAdd || entry[1]] : entry
            );
            commitEntries(nextEntries);
        } else {
            commitEntries([...entries, [keyToAdd, valToAdd]]);
        }

        if (overrideKey === undefined) {
            setNewKey('');
            setNewValue('');
        }
    };

    const inputCls = isRoyal
        ? 'border-[#c8a96e]/60 bg-[#fbf8ef] text-[#2b1810] placeholder:text-[#8c6d48]/60 focus:border-[#70121e]'
        : isWiki
            ? 'border-[#d4c8af] bg-white text-[#1a1a1a] placeholder:text-stone-400 focus:border-[#b91c1c]'
            : isVoyager
                ? 'border-[#2dd4bf]/30 bg-[#081314] text-[#f5e9d0] placeholder:text-[#2dd4bf]/40 focus:border-[#2dd4bf]'
                : 'border-slate-700 bg-slate-900 text-white placeholder:text-slate-500 focus:border-[#fef08a]';

    const rowCls = isRoyal
        ? 'border-[#c8a96e]/40 bg-[#ede2cc]/55'
        : isWiki
            ? 'border-[#d4c8af] bg-[#faf6ed]'
            : isVoyager
                ? 'border-[#2dd4bf]/20 bg-[#0c1d1f]/70'
                : 'border-slate-700/60 bg-slate-900/50';

    const keyTextCls = isRoyal
        ? 'text-[#70121e]'
        : isWiki
            ? 'text-[#991b1b]'
            : isVoyager
                ? 'text-[#2dd4bf]'
                : 'text-[#fef08a]';

    const valTextCls = isRoyal
        ? 'text-[#2b1810]'
        : isWiki
            ? 'text-[#292524]'
            : isVoyager
                ? 'text-[#f5e9d0]'
                : 'text-slate-200';

    const addBtnCls = isRoyal
        ? 'bg-[#70121e] text-[#fff8e7] hover:bg-[#881337] border border-[#c8a96e]/60'
        : isWiki
            ? 'bg-[#b91c1c] text-white hover:bg-[#991b1b]'
            : isVoyager
                ? 'bg-[#2dd4bf] text-[#041e1e] hover:bg-[#5eead4]'
                : 'bg-[#fef08a] text-black hover:bg-yellow-400';

    const datalistId = `custom-attr-keys-${entityType || 'any'}`;

    return (
        <div className="col-span-12 space-y-3">
            {/* Existing attributes list */}
            {entries.length > 0 && (
                <div className="space-y-2">
                    {entries.map(([key, value], idx) => {
                        const isEditing = editingIndex === idx;
                        return (
                            <div
                                key={`${key}-${idx}`}
                                draggable={!isEditing}
                                onDragStart={() => setDragIndex(idx)}
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    e.dataTransfer.dropEffect = 'move';
                                }}
                                onDrop={() => handleDrop(idx)}
                                onDragEnd={() => setDragIndex(null)}
                                className={`flex flex-col sm:flex-row sm:items-center gap-2.5 p-2.5 rounded-xl border transition-all ${rowCls} ${
                                    dragIndex === idx ? 'opacity-50 scale-[0.99]' : ''
                                }`}
                            >
                                <div className="flex items-center gap-1.5 shrink-0">
                                    <span
                                        className="opacity-35 hover:opacity-75 cursor-grab active:cursor-grabbing p-0.5"
                                        title="Drag to reorder"
                                    >
                                        <GripVertical size={14} />
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => handleMove(idx, -1)}
                                        disabled={idx === 0}
                                        className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/10 opacity-50 hover:opacity-100 disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer"
                                        title="Move up"
                                    >
                                        <ArrowUp size={12} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleMove(idx, 1)}
                                        disabled={idx === entries.length - 1}
                                        className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/10 opacity-50 hover:opacity-100 disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer"
                                        title="Move down"
                                    >
                                        <ArrowDown size={12} />
                                    </button>
                                </div>

                                {isEditing ? (
                                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2 min-w-0">
                                        <input
                                            type="text"
                                            value={editKeyInput}
                                            onChange={(e) => setEditKeyInput(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault();
                                                    handleSaveEdit(idx);
                                                } else if (e.key === 'Escape') {
                                                    handleCancelEdit();
                                                }
                                            }}
                                            placeholder="Attribute Name"
                                            aria-label="Attribute Key"
                                            autoFocus
                                            className={`w-full px-2.5 py-1.5 rounded-lg border text-xs font-mono font-bold focus:outline-none ${inputCls}`}
                                        />
                                        <input
                                            type="text"
                                            value={editValueInput}
                                            onChange={(e) => setEditValueInput(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault();
                                                    handleSaveEdit(idx);
                                                } else if (e.key === 'Escape') {
                                                    handleCancelEdit();
                                                }
                                            }}
                                            placeholder="Attribute Value"
                                            aria-label="Attribute Value"
                                            className={`w-full px-2.5 py-1.5 rounded-lg border text-xs font-mono focus:outline-none ${inputCls}`}
                                        />
                                    </div>
                                ) : (
                                    <div
                                        onClick={() => handleStartEdit(idx, key, value)}
                                        className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-3 min-w-0 cursor-pointer rounded-lg px-1.5 py-0.5 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                                        title="Click to edit key or value"
                                    >
                                        <span className={`font-mono text-xs font-bold truncate flex items-center gap-1 ${keyTextCls}`}>
                                            <Hash size={11} className="opacity-60 shrink-0" />
                                            {key}
                                        </span>
                                        <span className={`text-xs font-mono truncate ${valTextCls}`}>
                                            {value || <span className="opacity-40 italic">empty</span>}
                                        </span>
                                    </div>
                                )}

                                <div className="flex items-center gap-1 shrink-0 self-end sm:self-center">
                                    {isEditing ? (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => handleSaveEdit(idx)}
                                                disabled={!editKeyInput.trim()}
                                                className={`p-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-30 ${
                                                    isRoyal ? 'text-[#70121e] hover:bg-[#c8a96e]/30' : isWiki ? 'text-[#b91c1c] hover:bg-rose-200/40' : 'text-emerald-400 hover:bg-emerald-500/20'
                                                }`}
                                                title="Save changes"
                                            >
                                                <Check size={14} />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleCancelEdit}
                                                className="p-1.5 rounded-lg transition-colors cursor-pointer opacity-60 hover:opacity-100 hover:bg-black/10 dark:hover:bg-white/10"
                                                title="Cancel"
                                            >
                                                <X size={14} />
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => handleStartEdit(idx, key, value)}
                                                className={`p-1.5 rounded-lg transition-colors opacity-60 hover:opacity-100 cursor-pointer ${
                                                    isRoyal ? 'text-[#70121e] hover:bg-[#c8a96e]/20' : isWiki ? 'text-[#b91c1c] hover:bg-rose-200/30' : 'hover:bg-white/10'
                                                }`}
                                                title="Edit key & value"
                                            >
                                                <Pencil size={12} />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(idx)}
                                                className="p-1.5 rounded-lg transition-colors opacity-60 hover:opacity-100 text-red-500 hover:bg-red-500/15 cursor-pointer"
                                                title="Delete attribute"
                                            >
                                                <Trash2 size={12} />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Add new attribute bar */}
            <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-3 rounded-xl border-2 border-dashed transition-all ${
                isRoyal ? 'border-[#c8a96e]/40 bg-[#ede2cc]/30' : isWiki ? 'border-[#d4c8af] bg-[#faf6ed]/60' : isVoyager ? 'border-[#2dd4bf]/25 bg-[#081314]/60' : 'border-slate-700/60 bg-black/15'
            }`}>
                <datalist id={datalistId}>
                    {suggestedKeys.map((k) => (
                        <option key={k} value={k} />
                    ))}
                </datalist>
                <input
                    type="text"
                    list={datalistId}
                    value={newKey}
                    onChange={(e) => setNewKey(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddNew();
                        }
                    }}
                    placeholder="Attribute Name (e.g., 'Bloodline', 'Rank')"
                    className={`flex-1 min-w-0 px-3 py-2 rounded-lg border text-xs font-mono focus:outline-none ${inputCls}`}
                />
                <input
                    type="text"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddNew();
                        }
                    }}
                    placeholder="Value (e.g., 'Daleth (4)')"
                    className={`flex-1 min-w-0 px-3 py-2 rounded-lg border text-xs font-mono focus:outline-none ${inputCls}`}
                />
                <button
                    type="button"
                    onClick={() => handleAddNew()}
                    disabled={!newKey.trim()}
                    className={`px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-1.5 shrink-0 ${addBtnCls}`}
                >
                    <Plus size={14} /> Add
                </button>
            </div>

            {/* Realm Key Suggestions (from existing Codex entries) */}
            {suggestedKeys.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider opacity-55 flex items-center gap-1 mr-1">
                        <Sparkles size={11} /> Reuse from Realm:
                    </span>
                    {suggestedKeys.map((k) => (
                        <button
                            key={k}
                            type="button"
                            onClick={() => setNewKey(k)}
                            className={`text-[10px] font-mono px-2 py-0.5 rounded-full border transition-all cursor-pointer ${
                                isRoyal
                                    ? 'border-[#c8a96e]/50 bg-[#ede2cc]/50 text-[#3d0a10] hover:bg-[#c8a96e]/30'
                                    : isWiki
                                        ? 'border-[#d4c8af] bg-white text-[#2b1810] hover:border-[#b91c1c]'
                                        : isVoyager
                                            ? 'border-[#2dd4bf]/30 bg-[#0c1d1f] text-[#2dd4bf] hover:bg-[#2dd4bf]/15'
                                            : 'border-slate-700 bg-slate-800/70 text-slate-300 hover:border-[#fef08a]/50 hover:text-[#fef08a]'
                            }`}
                            title={`Fill attribute name "${k}"`}
                        >
                            + {k}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};
