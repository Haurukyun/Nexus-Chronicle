import React, { useMemo, useState } from 'react';
import {
    Plus, Pencil, Trash2, Check, X, ArrowUp, ArrowDown,
    GripVertical, Sparkles, Hash, Layers, Globe, FolderOpen,
    Type, Gauge, Tag as TagIcon, ToggleLeft, MessageSquare
} from 'lucide-react';
import { EntityType, WorldEntity } from '../../types';
import {
    CustomAttributeType,
    getAvailableAttributeCategories,
    parseBooleanValue,
    parseMeterValue,
    renameCustomAttributeAcrossWorld
} from '../../utils/customAttributeUtils';
import { useWorldStore } from '../../store/useWorldStore';

interface CustomAttributesEditorProps {
    attributes: Record<string, string>;
    attributeTypes?: Record<string, CustomAttributeType>;
    attributeCategories?: Record<string, string>;
    attributeNotes?: Record<string, string>;
    onChange: (
        attrs: Record<string, string>,
        types?: Record<string, CustomAttributeType>,
        categories?: Record<string, string>,
        notes?: Record<string, string>
    ) => void;
    themeId: string;
    entityType?: EntityType;
    allEntities?: WorldEntity[];
}

const TYPE_OPTIONS: Array<{
    id: CustomAttributeType;
    label: string;
    hint: string;
    icon: React.FC<{ size?: number; className?: string }>;
}> = [
    { id: 'text', label: 'Text', hint: 'Words or [[Entity]] links', icon: Type },
    { id: 'number', label: 'Meter', hint: 'Numeric or bar (e.g. 85/100)', icon: Gauge },
    { id: 'tag', label: 'Tag', hint: 'Badge / comma-separated tags', icon: TagIcon },
    { id: 'boolean', label: 'Flag', hint: 'Yes / No toggle', icon: ToggleLeft },
];

export const CustomAttributesEditor: React.FC<CustomAttributesEditorProps> = ({
    attributes,
    attributeTypes = {},
    attributeCategories = {},
    attributeNotes = {},
    onChange,
    themeId,
    entityType,
    allEntities = []
}) => {
    const world = useWorldStore(s => s.world);
    const setWorld = useWorldStore(s => s.setWorld);

    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [editKeyInput, setEditKeyInput] = useState('');
    const [editValueInput, setEditValueInput] = useState('');
    const [editTypeInput, setEditTypeInput] = useState<CustomAttributeType>('text');
    const [editCategoryInput, setEditCategoryInput] = useState<string>('custom');
    const [editNoteInput, setEditNoteInput] = useState<string>('');
    const [renameAcrossRealm, setRenameAcrossRealm] = useState(false);

    const [newKey, setNewKey] = useState('');
    const [newValue, setNewValue] = useState('');
    const [newMeterMax, setNewMeterMax] = useState('');
    const [newType, setNewType] = useState<CustomAttributeType>('text');
    const [newCategory, setNewCategory] = useState<string>('custom');
    const [newNote, setNewNote] = useState<string>('');
    const [dragIndex, setDragIndex] = useState<number | null>(null);
    const [templateNotice, setTemplateNotice] = useState<string | null>(null);

    const isRoyal = themeId === 'royal-codex';
    const isWiki = themeId === 'wiki';
    const isVoyager = themeId === 'grand-voyager';

    const entries = useMemo(() => Object.entries(attributes || {}), [attributes]);
    const categoryOptions = useMemo(() => getAvailableAttributeCategories(entityType), [entityType]);
    const categoryLabelMap = useMemo(
        () => new Map(categoryOptions.map(c => [c.id, c.label])),
        [categoryOptions]
    );

    const categoryTemplate = useMemo(() => {
        if (!entityType) return [];
        return world?.customAttributeTemplates?.[entityType] || [];
    }, [world?.customAttributeTemplates, entityType]);

    const resolveType = (key: string): CustomAttributeType => {
        if (attributeTypes[key]) return attributeTypes[key];
        const tpl = categoryTemplate.find(t => t.key.toLowerCase() === key.toLowerCase());
        return tpl?.type || 'text';
    };

    const resolveCategory = (key: string): string => {
        const explicit = attributeCategories[key];
        if (explicit && categoryLabelMap.has(explicit)) return explicit;
        const tpl = categoryTemplate.find(t => t.key.toLowerCase() === key.toLowerCase());
        if (tpl?.category && categoryLabelMap.has(tpl.category)) return tpl.category;
        return 'custom';
    };

    // Collect existing custom attribute keys from the user's own Codex (100% local)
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

    const commitEntries = (
        nextEntries: Array<[string, string]>,
        nextTypes: Record<string, CustomAttributeType> = attributeTypes,
        nextCategories: Record<string, string> = attributeCategories,
        nextNotes: Record<string, string> = attributeNotes
    ) => {
        const nextObj: Record<string, string> = {};
        const cleanedTypes: Record<string, CustomAttributeType> = {};
        const cleanedCategories: Record<string, string> = {};
        const cleanedNotes: Record<string, string> = {};

        for (const [k, v] of nextEntries) {
            nextObj[k] = v;
            if (nextTypes[k] && nextTypes[k] !== 'text') {
                cleanedTypes[k] = nextTypes[k];
            }
            if (nextCategories[k] && nextCategories[k] !== 'custom') {
                cleanedCategories[k] = nextCategories[k];
            }
            if (nextNotes[k]?.trim()) {
                cleanedNotes[k] = nextNotes[k].trim();
            }
        }
        onChange(nextObj, cleanedTypes, cleanedCategories, cleanedNotes);
    };

    const handleStartEdit = (idx: number, key: string, value: string) => {
        setEditingIndex(idx);
        setEditKeyInput(key);
        setEditValueInput(value);
        setEditTypeInput(resolveType(key));
        setEditCategoryInput(resolveCategory(key));
        setEditNoteInput(attributeNotes[key] || '');
        setRenameAcrossRealm(false);
    };

    const handleSaveEdit = (idx: number) => {
        const trimmedKey = editKeyInput.trim();
        if (!trimmedKey) return;
        const oldKey = entries[idx]?.[0];

        const nextEntries = entries.map((entry, i): [string, string] =>
            i === idx ? [trimmedKey, editValueInput] : entry
        );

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

        const nextTypes = { ...attributeTypes };
        const nextCats = { ...attributeCategories };
        const nextNotes = { ...attributeNotes };
        if (oldKey && oldKey !== trimmedKey) {
            delete nextTypes[oldKey];
            delete nextCats[oldKey];
            delete nextNotes[oldKey];
        }
        nextTypes[trimmedKey] = editTypeInput;
        nextCats[trimmedKey] = editCategoryInput;
        if (editNoteInput.trim()) {
            nextNotes[trimmedKey] = editNoteInput.trim();
        } else {
            delete nextNotes[trimmedKey];
        }

        commitEntries(deduped, nextTypes, nextCats, nextNotes);

        if (renameAcrossRealm && oldKey && oldKey !== trimmedKey && setWorld) {
            setWorld(prev => renameCustomAttributeAcrossWorld(prev, oldKey, trimmedKey));
        }

        setEditingIndex(null);
        setRenameAcrossRealm(false);
    };

    const handleCancelEdit = () => {
        setEditingIndex(null);
        setRenameAcrossRealm(false);
    };

    const handleDelete = (idx: number) => {
        const keyToDelete = entries[idx]?.[0];
        if (editingIndex === idx) setEditingIndex(null);
        const nextTypes = { ...attributeTypes };
        const nextCats = { ...attributeCategories };
        const nextNotes = { ...attributeNotes };
        if (keyToDelete) {
            delete nextTypes[keyToDelete];
            delete nextCats[keyToDelete];
            delete nextNotes[keyToDelete];
        }
        commitEntries(entries.filter((_, i) => i !== idx), nextTypes, nextCats, nextNotes);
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

    const handleAddNew = () => {
        const keyToAdd = newKey.trim();
        if (!keyToAdd) return;

        let valToAdd = newValue;
        if (newType === 'boolean') {
            valToAdd = newValue.trim() ? (parseBooleanValue(newValue) ? 'Yes' : 'No') : 'Yes';
        } else if (newType === 'number' && newMeterMax.trim() && !newValue.includes('/')) {
            valToAdd = `${newValue.trim() || '0'}/${newMeterMax.trim()}`;
        }

        const existingIdx = entries.findIndex(([k]) => k.toLowerCase() === keyToAdd.toLowerCase());
        const nextTypes = { ...attributeTypes, [keyToAdd]: newType };
        const nextCats = { ...attributeCategories, [keyToAdd]: newCategory };
        const nextNotes = { ...attributeNotes };
        if (newNote.trim()) {
            nextNotes[keyToAdd] = newNote.trim();
        }

        if (existingIdx >= 0) {
            const nextEntries = entries.map((entry, i): [string, string] =>
                i === existingIdx ? [entry[0], valToAdd || entry[1]] : entry
            );
            commitEntries(nextEntries, nextTypes, nextCats, nextNotes);
        } else {
            commitEntries([...entries, [keyToAdd, valToAdd]], nextTypes, nextCats, nextNotes);
        }

        setNewKey('');
        setNewValue('');
        setNewMeterMax('');
        setNewNote('');
        setNewType('text');
        setNewCategory('custom');
    };

    const handleSaveCategoryTemplate = () => {
        if (!entityType || !setWorld || entries.length === 0) return;
        const templateItems = entries.map(([key]) => ({
            key,
            type: resolveType(key),
            category: resolveCategory(key)
        }));
        setWorld(prev => ({
            ...prev,
            customAttributeTemplates: {
                ...(prev.customAttributeTemplates || {}),
                [entityType]: templateItems
            }
        }));
        setTemplateNotice(`Saved ${templateItems.length} fields as ${entityType} template`);
        setTimeout(() => setTemplateNotice(null), 2500);
    };

    const handleApplyCategoryTemplate = () => {
        if (!categoryTemplate.length) return;
        const existingKeys = new Set(entries.map(([k]) => k.toLowerCase()));
        const additions: Array<[string, string]> = [];
        const nextTypes = { ...attributeTypes };
        const nextCats = { ...attributeCategories };

        for (const tpl of categoryTemplate) {
            if (!existingKeys.has(tpl.key.toLowerCase())) {
                additions.push([tpl.key, tpl.type === 'boolean' ? 'No' : '']);
            }
            if (tpl.type && !nextTypes[tpl.key]) {
                nextTypes[tpl.key] = tpl.type;
            }
            if (tpl.category && !nextCats[tpl.key]) {
                nextCats[tpl.key] = tpl.category;
            }
        }

        if (additions.length > 0) {
            commitEntries([...entries, ...additions], nextTypes, nextCats, attributeNotes);
            setTemplateNotice(`Applied ${additions.length} template field${additions.length > 1 ? 's' : ''}`);
        } else {
            setTemplateNotice('All template fields already present');
        }
        setTimeout(() => setTemplateNotice(null), 2500);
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

    const fieldLabelCls = `block text-[10px] font-bold uppercase tracking-wider mb-1 ${
        isRoyal ? 'text-[#5c2a12]/80' : isWiki ? 'text-stone-600' : 'opacity-65'
    }`;

    const datalistId = `custom-attr-keys-${entityType || 'any'}`;

    return (
        <div className="col-span-12 space-y-4">
            {/* Category Schema Template Bar */}
            {entityType && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                        {categoryTemplate.length > 0 && (
                            <button
                                type="button"
                                onClick={handleApplyCategoryTemplate}
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                                    isRoyal
                                        ? 'border-[#c8a96e]/50 bg-[#ede2cc]/60 text-[#3d0a10] hover:bg-[#c8a96e]/30'
                                        : isWiki
                                            ? 'border-[#d4c8af] bg-white text-[#2b1810] hover:border-[#b91c1c]'
                                            : isVoyager
                                                ? 'border-[#2dd4bf]/30 bg-[#0c1d1f] text-[#2dd4bf] hover:bg-[#2dd4bf]/15'
                                                : 'border-slate-700 bg-slate-800/70 text-[#fef08a] hover:border-[#fef08a]/50'
                                }`}
                                title="Add missing category template fields to this entity"
                            >
                                <Layers size={12} /> Apply {entityType} Template ({categoryTemplate.length})
                            </button>
                        )}
                        {entries.length > 0 && (
                            <button
                                type="button"
                                onClick={handleSaveCategoryTemplate}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-current/20 text-[11px] font-bold uppercase tracking-wider opacity-75 hover:opacity-100 cursor-pointer transition-colors"
                                title={`Save current attribute keys as the default template for new ${entityType} entries`}
                            >
                                Save Keys as {entityType} Template
                            </button>
                        )}
                    </div>
                    {templateNotice && (
                        <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">{templateNotice}</span>
                    )}
                </div>
            )}

            {/* Existing attributes list */}
            {entries.length > 0 && (
                <div className="space-y-2">
                    {entries.map(([key, value], idx) => {
                        const isEditing = editingIndex === idx;
                        const attrType = resolveType(key);
                        const attrCategory = resolveCategory(key);
                        const attrNote = attributeNotes[key] || '';
                        const meter = attrType === 'number' ? parseMeterValue(value) : null;
                        const boolVal = attrType === 'boolean' ? parseBooleanValue(value) : false;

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
                                className={`flex flex-col gap-2.5 p-3 rounded-xl border transition-colors ${rowCls} ${
                                    dragIndex === idx ? 'opacity-50' : ''
                                }`}
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                                    <div className="flex items-center gap-1 shrink-0">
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
                                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-2.5 min-w-0">
                                            <div className="sm:col-span-4">
                                                <label className={fieldLabelCls}>Name</label>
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
                                                    className={`w-full px-2.5 py-1.5 rounded-lg border text-xs font-bold focus:outline-none ${inputCls}`}
                                                />
                                            </div>
                                            <div className="sm:col-span-3">
                                                <label className={fieldLabelCls}>Section Category</label>
                                                <select
                                                    value={editCategoryInput}
                                                    onChange={(e) => setEditCategoryInput(e.target.value)}
                                                    aria-label="Attribute Section"
                                                    className={`w-full px-2 py-1.5 rounded-lg border text-xs focus:outline-none ${inputCls}`}
                                                >
                                                    {categoryOptions.map(opt => (
                                                        <option key={opt.id} value={opt.id}>{opt.label}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="sm:col-span-2">
                                                <label className={fieldLabelCls}>Type</label>
                                                <select
                                                    value={editTypeInput}
                                                    onChange={(e) => setEditTypeInput(e.target.value as CustomAttributeType)}
                                                    aria-label="Attribute Type"
                                                    className={`w-full px-2 py-1.5 rounded-lg border text-xs focus:outline-none ${inputCls}`}
                                                >
                                                    {TYPE_OPTIONS.map(t => (
                                                        <option key={t.id} value={t.id}>{t.label}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="sm:col-span-3">
                                                <label className={fieldLabelCls}>Value</label>
                                                {editTypeInput === 'boolean' ? (
                                                    <button
                                                        type="button"
                                                        onClick={() => setEditValueInput(parseBooleanValue(editValueInput) ? 'No' : 'Yes')}
                                                        className={`w-full px-2.5 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                                                            parseBooleanValue(editValueInput)
                                                                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-600 dark:text-emerald-400'
                                                                : 'bg-black/10 border-current/20 opacity-75'
                                                        }`}
                                                    >
                                                        {parseBooleanValue(editValueInput) ? '✓ Yes' : '✗ No'}
                                                    </button>
                                                ) : (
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
                                                        placeholder={editTypeInput === 'number' ? '85/100 or 42' : 'Value'}
                                                        aria-label="Attribute Value"
                                                        className={`w-full px-2.5 py-1.5 rounded-lg border text-xs focus:outline-none ${inputCls}`}
                                                    />
                                                )}
                                            </div>
                                            <div className="sm:col-span-12">
                                                <input
                                                    type="text"
                                                    value={editNoteInput}
                                                    onChange={(e) => setEditNoteInput(e.target.value)}
                                                    placeholder="Optional note or context (e.g. 'Measured on Netherworld Rank scale')"
                                                    aria-label="Attribute Note"
                                                    className={`w-full px-2.5 py-1.5 rounded-lg border text-xs focus:outline-none ${inputCls}`}
                                                />
                                            </div>
                                        </div>
                                    ) : (
                                        <div
                                            onClick={() => handleStartEdit(idx, key, value)}
                                            className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-4 min-w-0 cursor-pointer rounded-lg px-2 py-1 hover:bg-black/5 dark:hover:bg-white/5 transition-colors items-center"
                                            title="Click to edit name, section, type, or value"
                                        >
                                            <div className="min-w-0 flex flex-wrap items-center gap-1.5">
                                                <Hash size={12} className={`opacity-60 shrink-0 ${keyTextCls}`} />
                                                <span className={`text-sm font-bold truncate ${keyTextCls}`}>{key}</span>
                                                {attrCategory !== 'custom' && (
                                                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-md bg-black/10 dark:bg-white/10 opacity-75">
                                                        <FolderOpen size={10} />
                                                        {categoryLabelMap.get(attrCategory) || attrCategory}
                                                    </span>
                                                )}
                                                {attrType !== 'text' && (
                                                    <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-black/10 dark:bg-white/10 opacity-65">
                                                        {TYPE_OPTIONS.find(t => t.id === attrType)?.label || attrType}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="min-w-0">
                                                {attrType === 'boolean' ? (
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                                                        boolVal
                                                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-600 dark:text-emerald-400'
                                                            : 'bg-black/10 border-current/15 opacity-60'
                                                    }`}>
                                                        {boolVal ? '✓ Yes' : '✗ No'}
                                                    </span>
                                                ) : attrType === 'tag' ? (
                                                    <div className="flex flex-wrap gap-1">
                                                        {(value || '—').split(',').map(s => s.trim()).filter(Boolean).map((tag, tIdx) => (
                                                            <span
                                                                key={tIdx}
                                                                className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${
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
                                                ) : meter ? (
                                                    <div className="space-y-1">
                                                        <span className={`text-sm font-medium ${valTextCls}`}>{value}</span>
                                                        <div className="w-full h-1.5 rounded-full bg-black/15 dark:bg-black/50 overflow-hidden">
                                                            <div
                                                                className={`h-full rounded-full ${isRoyal ? 'bg-[#70121e]' : isVoyager ? 'bg-[#2dd4bf]' : 'bg-amber-400'}`}
                                                                style={{ width: `${meter.percent}%` }}
                                                            />
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <span className={`text-sm truncate block ${valTextCls}`}>
                                                        {value || <span className="opacity-40 italic">empty</span>}
                                                    </span>
                                                )}
                                                {attrNote && (
                                                    <div className="flex items-center gap-1 text-[11px] opacity-60 mt-0.5 truncate">
                                                        <MessageSquare size={10} className="shrink-0" />
                                                        <span className="truncate">{attrNote}</span>
                                                    </div>
                                                )}
                                            </div>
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
                                                    title="Edit name, section, type & value"
                                                >
                                                    <Pencil size={13} />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(idx)}
                                                    className="p-1.5 rounded-lg transition-colors opacity-60 hover:opacity-100 text-red-500 hover:bg-red-500/15 cursor-pointer"
                                                    title="Delete attribute"
                                                >
                                                    <Trash2 size={13} />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>

                                {isEditing && editKeyInput.trim() && editKeyInput.trim() !== key && (
                                    <label className="flex items-center gap-2 text-xs pl-1 cursor-pointer opacity-80 hover:opacity-100">
                                        <input
                                            type="checkbox"
                                            checked={renameAcrossRealm}
                                            onChange={(e) => setRenameAcrossRealm(e.target.checked)}
                                            className="rounded"
                                        />
                                        <Globe size={12} />
                                        <span>Also rename "{key}" → "{editKeyInput.trim()}" across all entities in this realm</span>
                                    </label>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Complete Create New Attribute Card */}
            <div className={`p-4 rounded-xl border-2 border-dashed space-y-3 ${
                isRoyal ? 'border-[#c8a96e]/45 bg-[#ede2cc]/30' : isWiki ? 'border-[#d4c8af] bg-[#faf6ed]/60' : isVoyager ? 'border-[#2dd4bf]/25 bg-[#081314]/60' : 'border-slate-700/60 bg-black/15'
            }`}>
                <datalist id={datalistId}>
                    {suggestedKeys.map((k) => (
                        <option key={k} value={k} />
                    ))}
                </datalist>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-6">
                        <label className={fieldLabelCls}>Attribute Name</label>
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
                            placeholder="e.g., Bloodline, Demon Rank, Bounty..."
                            className={`w-full px-3 py-2 rounded-lg border text-xs focus:outline-none ${inputCls}`}
                        />
                    </div>

                    <div className="sm:col-span-6">
                        <label className={fieldLabelCls}>Place Under Section</label>
                        <select
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            aria-label="Place Under Section"
                            className={`w-full px-3 py-2 rounded-lg border text-xs focus:outline-none ${inputCls}`}
                        >
                            {categoryOptions.map(opt => (
                                <option key={opt.id} value={opt.id}>{opt.label}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Type Selector Pills */}
                <div>
                    <label className={fieldLabelCls}>Value Format</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {TYPE_OPTIONS.map(opt => {
                            const active = newType === opt.id;
                            const Icon = opt.icon;
                            return (
                                <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => setNewType(opt.id)}
                                    title={opt.hint}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                                        active
                                            ? (isRoyal
                                                ? 'bg-[#70121e] text-[#fff8e7] border-[#70121e]'
                                                : isWiki
                                                    ? 'bg-[#b91c1c] text-white border-[#b91c1c]'
                                                    : isVoyager
                                                        ? 'bg-[#2dd4bf]/20 text-[#2dd4bf] border-[#2dd4bf]'
                                                        : 'bg-[#fef08a] text-black border-[#fef08a]')
                                            : `${inputCls} opacity-75 hover:opacity-100`
                                    }`}
                                >
                                    <Icon size={13} className="shrink-0" />
                                    <div className="min-w-0">
                                        <div className="text-xs font-bold leading-tight">{opt.label}</div>
                                        <div className="text-[10px] opacity-75 truncate">{opt.hint}</div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Value & Optional Note */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                    {newType === 'boolean' ? (
                        <div className="sm:col-span-5">
                            <label className={fieldLabelCls}>State</label>
                            <button
                                type="button"
                                onClick={() => setNewValue(parseBooleanValue(newValue || 'Yes') ? 'No' : 'Yes')}
                                className={`w-full px-3 py-2 rounded-lg border text-xs font-bold cursor-pointer ${
                                    parseBooleanValue(newValue || 'Yes')
                                        ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-600 dark:text-emerald-400'
                                        : 'bg-black/10 border-current/20 opacity-75'
                                }`}
                            >
                                {parseBooleanValue(newValue || 'Yes') ? '✓ Yes' : '✗ No'}
                            </button>
                        </div>
                    ) : newType === 'number' ? (
                        <>
                            <div className="sm:col-span-3">
                                <label className={fieldLabelCls}>Value</label>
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
                                    placeholder="85 or 85/100"
                                    className={`w-full px-3 py-2 rounded-lg border text-xs focus:outline-none ${inputCls}`}
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className={fieldLabelCls}>Max (opt.)</label>
                                <input
                                    type="text"
                                    value={newMeterMax}
                                    onChange={(e) => setNewMeterMax(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            handleAddNew();
                                        }
                                    }}
                                    placeholder="100"
                                    className={`w-full px-3 py-2 rounded-lg border text-xs focus:outline-none ${inputCls}`}
                                />
                            </div>
                        </>
                    ) : (
                        <div className="sm:col-span-5">
                            <label className={fieldLabelCls}>
                                {newType === 'tag' ? 'Tags (comma-separated)' : 'Value (supports [[Entity]] links)'}
                            </label>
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
                                placeholder={newType === 'tag' ? 'e.g. Royal, Arcane, S-Rank' : 'Value...'}
                                className={`w-full px-3 py-2 rounded-lg border text-xs focus:outline-none ${inputCls}`}
                            />
                        </div>
                    )}

                    <div className="sm:col-span-5">
                        <label className={fieldLabelCls}>Note / Context (Optional)</label>
                        <input
                            type="text"
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleAddNew();
                                }
                            }}
                            placeholder="Tooltip, unit, or lore note..."
                            className={`w-full px-3 py-2 rounded-lg border text-xs focus:outline-none ${inputCls}`}
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <button
                            type="button"
                            onClick={handleAddNew}
                            disabled={!newKey.trim()}
                            className={`w-full px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-1.5 ${addBtnCls}`}
                        >
                            <Plus size={14} /> Add
                        </button>
                    </div>
                </div>
            </div>

            {/* Realm Key Suggestions (from existing Codex entries) */}
            {suggestedKeys.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider opacity-60 flex items-center gap-1 mr-1">
                        <Sparkles size={11} /> Reuse from Realm:
                    </span>
                    {suggestedKeys.map((k) => (
                        <button
                            key={k}
                            type="button"
                            onClick={() => setNewKey(k)}
                            className={`text-xs px-2.5 py-0.5 rounded-full border transition-colors cursor-pointer ${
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
