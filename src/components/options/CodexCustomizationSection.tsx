import React, { useMemo, useState } from 'react';
import { Eye, EyeOff, Globe, Sparkles, Cpu, MapPin, Skull, Tag, Plus, X, Edit2, Check, Layers } from 'lucide-react';
import { EntityType, WorldData } from '../../types';
import { TYPE_LABELS } from '../../constants';
import { CodexCheckbox } from '../ui';
import { CONFIGURABLE_FIELDS, toggleFieldHidden } from '../../utils/fieldVisibilityUtils';
import { GENRE_TEMPLATE_LIST, applyGenreTemplateToWorld, getActiveGenreTemplate } from '../../utils/genreTemplates';
import { renameCustomAttributeAcrossWorld } from '../../utils/customAttributeUtils';

interface CodexCustomizationSectionProps {
    world: WorldData;
    setWorld: (w: WorldData) => void;
    isLight: boolean;
    themeId: string;
    selectedFieldType: EntityType;
    setSelectedFieldType: (t: EntityType) => void;
    applyGenreFieldDefaults: boolean;
    setApplyGenreFieldDefaults: (val: boolean) => void;
    allEntityTypes: EntityType[];
    selectedSuggestionType: EntityType;
    setSelectedSuggestionType: (t: EntityType) => void;
    newSuggestionInput: string;
    setNewSuggestionInput: (val: string) => void;
    onAddSuggestion: (e: React.FormEvent) => void;
    onRemoveSuggestion: (type: EntityType, idx: number) => void;
    onClearSuggestions: (type: EntityType) => void;
}

export const CodexCustomizationSection: React.FC<CodexCustomizationSectionProps> = ({
    world,
    setWorld,
    isLight,
    themeId,
    selectedFieldType,
    setSelectedFieldType,
    applyGenreFieldDefaults,
    setApplyGenreFieldDefaults,
    allEntityTypes,
    selectedSuggestionType,
    setSelectedSuggestionType,
    newSuggestionInput,
    setNewSuggestionInput,
    onAddSuggestion,
    onRemoveSuggestion,
    onClearSuggestions,
}) => {
    const isGrandVoyager = themeId === 'grand-voyager';
    const [renamingAttrKey, setRenamingAttrKey] = useState<string | null>(null);
    const [renameAttrDraft, setRenameAttrDraft] = useState('');

    const realmAttrStats = useMemo(() => {
        const counts = new Map<string, number>();
        for (const e of world.entities || []) {
            if (!e.customAttributes) continue;
            for (const key of Object.keys(e.customAttributes)) {
                counts.set(key, (counts.get(key) || 0) + 1);
            }
        }
        return Array.from(counts.entries())
            .map(([key, count]) => ({ key, count }))
            .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key));
    }, [world.entities]);

    const cardSurface = isLight
        ? 'bg-[#ede2cb]/60 border-[#c8a96e]/35'
        : isGrandVoyager
        ? 'bg-[#061517]/70 border-[#2dd4bf]/25'
        : 'bg-black/25 border-slate-700/70';

    const fields = CONFIGURABLE_FIELDS[selectedFieldType] || [];
    const hiddenForType = world.hiddenFields?.[selectedFieldType] || [];
    const fieldTypePills: EntityType[] = Object.keys(CONFIGURABLE_FIELDS) as EntityType[];

    const currentGenre = getActiveGenreTemplate(world);
    const getGenreIcon = (iconName: string) => {
        switch (iconName) {
            case 'Sparkles':
                return Sparkles;
            case 'Cpu':
                return Cpu;
            case 'MapPin':
                return MapPin;
            case 'Skull':
                return Skull;
            default:
                return Globe;
        }
    };

    return (
        <>
            {/* Field Visibility Config (Approach 6) */}
            <div className={`p-5 rounded-2xl border space-y-4 ${cardSurface}`}>
                <div className="flex items-center gap-2">
                    <Eye size={14} className={isLight ? 'text-[#70121e]' : isGrandVoyager ? 'text-[#2dd4bf]' : 'text-amber-400'} />
                    <span className={`text-[10px] font-black uppercase tracking-wider ${isLight ? 'text-[#70121e]' : isGrandVoyager ? 'text-[#2dd4bf]' : 'text-amber-300'}`}>
                        Field Visibility per Entity Type
                    </span>
                    <span className="text-[9px] opacity-40 font-mono">Approach 6</span>
                </div>
                <p className="text-[11px] opacity-60 font-serif italic">
                    Hide specific fields globally across all entities of the selected type. Hidden fields disappear from both the editor and viewer.
                </p>

                {/* Entity type pills */}
                <div className="flex flex-wrap gap-1.5">
                    {fieldTypePills.map((ft) => (
                        <button
                            key={ft}
                            type="button"
                            onClick={() => setSelectedFieldType(ft)}
                            className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider transition-colors cursor-pointer border ${
                                selectedFieldType === ft
                                    ? isLight
                                        ? 'bg-[#70121e] text-[#fff8e7] border-[#c8a96e]'
                                        : isGrandVoyager
                                        ? 'bg-[#2dd4bf]/20 text-[#2dd4bf] border-[#2dd4bf]/60'
                                        : 'bg-amber-500/20 text-amber-300 border-amber-500/60'
                                    : isLight
                                    ? 'bg-[#f7efe0]/80 text-[#2b1810]/70 border-[#c8a96e]/30 hover:bg-[#e8dabf]'
                                    : 'bg-slate-900/60 text-slate-300 border-slate-700/70 hover:bg-slate-800'
                            }`}
                        >
                            {ft}
                            {(world.hiddenFields?.[ft]?.length ?? 0) > 0 && (
                                <span className={`ml-1 text-[8px] font-mono ${isLight ? 'text-[#c8a96e]' : 'text-amber-400'}`}>
                                    {world.hiddenFields![ft]!.length}
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Field list */}
                {fields.length > 0 ? (
                    <div className="space-y-1.5">
                        {fields.map((field) => {
                            const isHidden = hiddenForType.includes(field.key);
                            return (
                                <div
                                    key={field.key}
                                    className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg border transition-colors ${
                                        isHidden
                                            ? isLight
                                                ? 'bg-[#f5e8d0]/60 border-[#c8a96e]/25 opacity-60'
                                                : 'bg-slate-900/40 border-slate-800 opacity-55'
                                            : isLight
                                            ? 'bg-white/60 border-[#c8a96e]/30'
                                            : 'bg-slate-900/60 border-slate-700/70'
                                    }`}
                                >
                                    <div className="flex items-center gap-2 min-w-0">
                                        {isHidden ? (
                                            <EyeOff size={12} className="shrink-0 opacity-50" />
                                        ) : (
                                            <Eye size={12} className={`shrink-0 ${isLight ? 'text-[#70121e]' : isGrandVoyager ? 'text-[#2dd4bf]' : 'text-amber-400'}`} />
                                        )}
                                        <span className={`text-[11px] font-serif truncate ${isHidden ? 'line-through opacity-50' : ''}`}>
                                            {field.label}
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const newHiddenFields = toggleFieldHidden(world.hiddenFields, selectedFieldType, field.key);
                                            setWorld({ ...world, hiddenFields: newHiddenFields });
                                        }}
                                        className={`shrink-0 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border transition-colors cursor-pointer ${
                                            isHidden
                                                ? isLight
                                                    ? 'bg-[#70121e]/10 text-[#70121e] border-[#70121e]/30 hover:bg-[#70121e]/20'
                                                    : 'bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20'
                                                : isLight
                                                ? 'bg-[#f7efe0] text-[#2b1810]/70 border-[#c8a96e]/40 hover:bg-red-50 hover:text-red-700 hover:border-red-300'
                                                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-red-900/20 hover:text-red-400 hover:border-red-700/40'
                                        }`}
                                    >
                                        {isHidden ? 'Show' : 'Hide'}
                                    </button>
                                </div>
                            );
                        })}
                        {hiddenForType.length > 0 && (
                            <button
                                type="button"
                                onClick={() => setWorld({ ...world, hiddenFields: { ...world.hiddenFields, [selectedFieldType]: [] } })}
                                className="text-[9px] font-mono text-red-400 hover:text-red-300 transition-colors uppercase tracking-wider cursor-pointer mt-1"
                            >
                                Reset {selectedFieldType} ({hiddenForType.length} hidden)
                            </button>
                        )}
                    </div>
                ) : (
                    <p className="text-[11px] opacity-40 italic text-center py-2">No configurable fields for this type.</p>
                )}
            </div>

            {/* Genre-Switchable Entity Templates (Approach 7) */}
            <div className={`p-5 rounded-2xl border space-y-4 ${cardSurface}`}>
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <div className="flex items-center gap-2">
                            <Globe size={14} className={isLight ? 'text-[#70121e]' : isGrandVoyager ? 'text-[#2dd4bf]' : 'text-amber-400'} />
                            <span className={`text-[10px] font-black uppercase tracking-wider ${isLight ? 'text-[#70121e]' : isGrandVoyager ? 'text-[#2dd4bf]' : 'text-amber-300'}`}>
                                Genre-Switchable Realm Template
                            </span>
                            <span className="text-[9px] opacity-40 font-mono">Approach 7</span>
                        </div>
                        <p className="text-[11px] opacity-60 font-serif italic mt-1">
                            Dynamically adapts entity terminology, threat ratings, equipment classifications, and recommended field visibility to match your setting's tone without modifying your underlying data.
                        </p>
                    </div>
                    <span
                        className={`px-2.5 py-1 rounded-full text-[9px] font-mono uppercase tracking-wider shrink-0 border ${
                            isLight
                                ? 'bg-[#70121e]/10 text-[#70121e] border-[#70121e]/25'
                                : isGrandVoyager
                                ? 'bg-[#2dd4bf]/10 text-[#2dd4bf] border-[#2dd4bf]/30'
                                : 'bg-amber-400/10 text-amber-300 border-amber-400/25'
                        }`}
                    >
                        Active: {currentGenre}
                    </span>
                </div>

                {/* Genre Template Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
                    {GENRE_TEMPLATE_LIST.map((tmpl) => {
                        const isSelected = currentGenre === tmpl.id;
                        const IconComponent = getGenreIcon(tmpl.icon);
                        return (
                            <div
                                key={tmpl.id}
                                onClick={() => {
                                    const nextWorld = applyGenreTemplateToWorld(world, tmpl.id, applyGenreFieldDefaults);
                                    setWorld(nextWorld);
                                }}
                                className={`p-3.5 rounded-xl border flex flex-col justify-between transition-colors cursor-pointer select-none text-left ${
                                    isSelected
                                        ? isLight
                                            ? 'bg-[#f7efe0] border-[#70121e] shadow-md ring-1 ring-[#70121e]/30'
                                            : isGrandVoyager
                                            ? 'bg-[#2dd4bf]/15 border-[#2dd4bf] shadow-md ring-1 ring-[#2dd4bf]/40'
                                            : 'bg-amber-500/15 border-amber-500 shadow-md ring-1 ring-amber-500/40'
                                        : isLight
                                        ? 'bg-white/50 border-[#c8a96e]/30 hover:bg-white/80 hover:border-[#c8a96e]/60'
                                        : 'bg-slate-900/50 border-slate-700/70 hover:bg-slate-800/70 hover:border-slate-500'
                                }`}
                            >
                                <div className="space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <div
                                            className={`p-1.5 rounded-lg ${
                                                isSelected
                                                    ? isLight
                                                        ? 'bg-[#70121e] text-[#fff8e7]'
                                                        : isGrandVoyager
                                                        ? 'bg-[#2dd4bf] text-[#061517]'
                                                        : 'bg-amber-400 text-black'
                                                    : isLight
                                                    ? 'bg-[#f0e4cc] text-[#70121e]'
                                                    : 'bg-slate-800 text-slate-300'
                                            }`}
                                        >
                                            <IconComponent size={14} />
                                        </div>
                                        {isSelected && (
                                            <span
                                                className={`text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded ${
                                                    isLight ? 'bg-[#70121e]/15 text-[#70121e]' : 'bg-amber-400/20 text-amber-300'
                                                }`}
                                            >
                                                Active
                                            </span>
                                        )}
                                    </div>
                                    <div className="font-bold text-xs leading-snug">{tmpl.label}</div>
                                    <div className="text-[10px] font-serif italic opacity-75">{tmpl.tagline}</div>
                                    <p className="text-[10px] opacity-60 leading-relaxed line-clamp-3">{tmpl.description}</p>
                                </div>
                                <button
                                    type="button"
                                    className={`mt-3 w-full py-1 rounded text-[9px] font-black uppercase tracking-wider transition-colors border ${
                                        isSelected
                                            ? isLight
                                                ? 'bg-[#70121e] text-[#fff8e7] border-[#70121e]'
                                                : isGrandVoyager
                                                ? 'bg-[#2dd4bf] text-[#061517] border-[#2dd4bf] font-bold'
                                                : 'bg-amber-400 text-black border-amber-400 font-bold'
                                            : isLight
                                            ? 'bg-[#f7efe0] text-[#2b1810]/70 border-[#c8a96e]/30 hover:bg-[#e8dabf]'
                                            : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white'
                                    }`}
                                >
                                    {isSelected ? '✓ Current Genre' : 'Select'}
                                </button>
                            </div>
                        );
                    })}
                </div>

                {/* Optional field auto-hide sync checkbox */}
                <div className="flex items-center gap-2 pt-1">
                    <CodexCheckbox checked={applyGenreFieldDefaults} onChange={setApplyGenreFieldDefaults} size="sm" />
                    <span
                        className="text-[11px] font-serif opacity-80 cursor-pointer"
                        onClick={() => setApplyGenreFieldDefaults(!applyGenreFieldDefaults)}
                    >
                        Auto-apply recommended field visibility defaults when switching genre (e.g. hides cybernetics in fantasy, hides magic in sci-fi).
                    </span>
                </div>
            </div>

            {/* Custom Suggestion Banks (Approach 3) */}
            <div className={`p-5 rounded-2xl border space-y-4 ${cardSurface}`}>
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <div className="flex items-center gap-2">
                            <Tag size={14} className={isLight ? 'text-[#70121e]' : isGrandVoyager ? 'text-[#2dd4bf]' : 'text-amber-400'} />
                            <span className={`text-[10px] font-black uppercase tracking-wider ${isLight ? 'text-[#70121e]' : isGrandVoyager ? 'text-[#2dd4bf]' : 'text-amber-300'}`}>
                                Custom Suggestion Banks
                            </span>
                            <span className="text-[9px] opacity-40 font-mono">Approach 3</span>
                        </div>
                        <p className="text-[11px] opacity-60 font-serif italic mt-1">
                            Create reusable traits, features, and keyword chips per entity category. Injected automatically into entity trait editors across your codex.
                        </p>
                    </div>
                    {world.customSuggestions?.[selectedSuggestionType]?.length ? (
                        <button
                            type="button"
                            onClick={() => onClearSuggestions(selectedSuggestionType)}
                            className="text-[9px] font-mono text-red-400 hover:text-red-300 transition-colors uppercase tracking-wider cursor-pointer"
                        >
                            Clear ({world.customSuggestions[selectedSuggestionType]?.length})
                        </button>
                    ) : null}
                </div>

                {/* Category Pills */}
                <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1 no-scrollbar">
                    {allEntityTypes.map((type) => {
                        const count = world.customSuggestions?.[type]?.length || 0;
                        const isSelected = selectedSuggestionType === type;
                        return (
                            <button
                                key={type}
                                type="button"
                                onClick={() => setSelectedSuggestionType(type)}
                                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-colors flex items-center gap-1.5 cursor-pointer border ${
                                    isSelected
                                        ? isLight
                                            ? 'bg-[#70121e] text-[#fff8e7] border-[#c8a96e] font-bold shadow-sm'
                                            : isGrandVoyager
                                            ? 'bg-[#2dd4bf]/20 text-[#2dd4bf] border-[#2dd4bf]/50 font-bold'
                                            : 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                                        : isLight
                                        ? 'bg-[#f7efe0]/80 hover:bg-[#e8dabf] text-[#2b1810]/70 border-[#c8a96e]/25'
                                        : 'bg-slate-900/60 hover:bg-slate-800 text-slate-300 border-slate-700/60'
                                }`}
                            >
                                <span>{TYPE_LABELS[type] || type}</span>
                                {count > 0 && (
                                    <span
                                        className={`px-1 rounded-full text-[8px] font-bold ${
                                            isSelected
                                                ? isLight
                                                    ? 'bg-black/20 text-white'
                                                    : 'bg-amber-400/30 text-amber-200'
                                                : isLight
                                                ? 'bg-black/10 text-black/60'
                                                : 'bg-slate-700 text-slate-200'
                                        }`}
                                    >
                                        {count}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Add New Suggestion Input */}
                <form onSubmit={onAddSuggestion} className="flex gap-2">
                    <input
                        type="text"
                        value={newSuggestionInput}
                        onChange={(e) => setNewSuggestionInput(e.target.value)}
                        placeholder={`Add new suggestion for ${TYPE_LABELS[selectedSuggestionType]} (e.g. Cybernetic, Arcane Crest)...`}
                        className={`flex-1 px-3 py-1.5 text-xs rounded-xl border outline-none font-serif ${
                            isLight
                                ? 'bg-[#fffdf9] border-[#c8a96e]/50 text-[#2b1810] focus:border-[#70121e]'
                                : 'bg-slate-900/60 border-slate-700 text-slate-200 focus:border-amber-400'
                        }`}
                    />
                    <button
                        type="submit"
                        disabled={!newSuggestionInput.trim()}
                        className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-40 ${
                            isLight
                                ? 'bg-[#70121e] text-[#fff8e7] border-[#c8a96e] hover:bg-[#851624]'
                                : isGrandVoyager
                                ? 'bg-[#2dd4bf]/20 text-[#2dd4bf] border-[#2dd4bf]/60 hover:bg-[#2dd4bf]/30'
                                : 'bg-amber-500/20 text-amber-300 border-amber-500/60 hover:bg-amber-500/30'
                        }`}
                    >
                        <Plus size={12} /> Add
                    </button>
                </form>

                {/* Suggestions Chips Container */}
                <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[9px] font-mono opacity-50 uppercase">
                        <span>Active Suggestions for {TYPE_LABELS[selectedSuggestionType]}</span>
                        <span>{(world.customSuggestions?.[selectedSuggestionType] || []).length} registered</span>
                    </div>
                    <div
                        className={`p-3 rounded-xl border min-h-[56px] flex flex-wrap gap-1.5 items-center ${
                            isLight ? 'bg-[#fffdf9]/70 border-[#c8a96e]/30' : 'bg-black/30 border-slate-700/70'
                        }`}
                    >
                        {(world.customSuggestions?.[selectedSuggestionType] || []).length === 0 ? (
                            <span className="text-[10px] opacity-40 font-serif italic">
                                No custom suggestions yet for this category. Type above to add one!
                            </span>
                        ) : (
                            (world.customSuggestions?.[selectedSuggestionType] || []).map((sugg, idx) => (
                                <span
                                    key={`${sugg}-${idx}`}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-serif border shadow-xs animate-in fade-in duration-150 ${
                                        isLight
                                            ? 'bg-[#fbf7ed] border-[#c8a96e]/50 text-[#2b1810]'
                                            : 'bg-slate-800/80 border-slate-700 text-slate-200'
                                    }`}
                                >
                                    <span>{sugg}</span>
                                    <button
                                        type="button"
                                        onClick={() => onRemoveSuggestion(selectedSuggestionType, idx)}
                                        className="hover:text-red-400 opacity-60 hover:opacity-100 p-0.5 rounded cursor-pointer transition-opacity"
                                        title="Remove suggestion"
                                    >
                                        <X size={11} />
                                    </button>
                                </span>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* Realm-Wide Custom Attribute Schema Manager */}
            <div className={`p-5 rounded-2xl border space-y-4 ${cardSurface}`}>
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <div className="flex items-center gap-2">
                            <Layers size={14} className={isLight ? 'text-[#70121e]' : isGrandVoyager ? 'text-[#2dd4bf]' : 'text-amber-400'} />
                            <span className={`text-[10px] font-black uppercase tracking-wider ${isLight ? 'text-[#70121e]' : isGrandVoyager ? 'text-[#2dd4bf]' : 'text-amber-300'}`}>
                                Realm Custom Attribute Keys ({realmAttrStats.length})
                            </span>
                        </div>
                        <p className="text-[11px] opacity-60 font-serif italic mt-1">
                            Inspect every custom attribute key in use across this realm and bulk-rename keys across all entities in one pass.
                        </p>
                    </div>
                </div>

                {realmAttrStats.length === 0 ? (
                    <p className="text-[11px] opacity-45 italic text-center py-2">
                        No custom attribute keys recorded in this realm yet.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1 no-scrollbar">
                        {realmAttrStats.map(({ key, count }) => {
                            const isRenaming = renamingAttrKey === key;
                            return (
                                <div
                                    key={key}
                                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border ${
                                        isLight ? 'bg-white/60 border-[#c8a96e]/30' : 'bg-slate-900/60 border-slate-700/70'
                                    }`}
                                >
                                    {isRenaming ? (
                                        <div className="flex items-center gap-1.5 flex-1 min-w-0">
                                            <input
                                                type="text"
                                                value={renameAttrDraft}
                                                onChange={(e) => setRenameAttrDraft(e.target.value)}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter' && renameAttrDraft.trim()) {
                                                        setWorld(renameCustomAttributeAcrossWorld(world, key, renameAttrDraft.trim()));
                                                        setRenamingAttrKey(null);
                                                    } else if (e.key === 'Escape') {
                                                        setRenamingAttrKey(null);
                                                    }
                                                }}
                                                className={`flex-1 min-w-0 px-2 py-1 rounded text-xs outline-none border ${
                                                    isLight
                                                        ? 'bg-white border-[#c8a96e] text-[#2b1810]'
                                                        : 'bg-black/40 border-amber-500/40 text-white'
                                                }`}
                                                autoFocus
                                            />
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (renameAttrDraft.trim()) {
                                                        setWorld(renameCustomAttributeAcrossWorld(world, key, renameAttrDraft.trim()));
                                                    }
                                                    setRenamingAttrKey(null);
                                                }}
                                                className="p-1 rounded bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30"
                                                title="Apply bulk rename"
                                            >
                                                <Check size={12} />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setRenamingAttrKey(null)}
                                                className="p-1 rounded opacity-60 hover:opacity-100"
                                                title="Cancel"
                                            >
                                                <X size={12} />
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="flex items-center gap-2 min-w-0">
                                                <span className="text-xs font-serif font-semibold truncate">{key}</span>
                                                <span className="text-[9px] font-mono opacity-55 shrink-0">
                                                    {count} {count === 1 ? 'entry' : 'entries'}
                                                </span>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setRenamingAttrKey(key);
                                                    setRenameAttrDraft(key);
                                                }}
                                                className="p-1 rounded opacity-55 hover:opacity-100 transition-opacity shrink-0"
                                                title={`Bulk rename "${key}" across all entities`}
                                            >
                                                <Edit2 size={12} />
                                            </button>
                                        </>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </>
    );
};
