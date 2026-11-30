import React from 'react';
import { Layers, ArrowRight, Check, Edit2, Copy, Download, Trash2 } from 'lucide-react';
import { WorldData, WorldPhase } from '../../types';

interface MultiverseRegistrySectionProps {
    worlds: WorldData[];
    activeWorldId: string;
    themeId: string;
    layoutMode: string;
    isLight: boolean;
    bgCard: string;
    accent: string;
    phaseColors: Record<WorldPhase, string>;
    phaseNames: Record<WorldPhase, string>;
    editingWorldId: string | null;
    editName: string;
    editDescription: string;
    setEditName: (val: string) => void;
    setEditDescription: (val: string) => void;
    onStartEdit: (world: WorldData) => void;
    onSaveEdit: (id: string) => void;
    onSwitchWorld: (id: string) => void;
    onDuplicateWorld: (id: string) => void;
    onExportWorld: (id?: string) => void;
    onRequestDeleteWorld: (world: WorldData) => void;
}

export const MultiverseRegistrySection: React.FC<MultiverseRegistrySectionProps> = ({
    worlds,
    activeWorldId,
    themeId,
    layoutMode,
    isLight,
    bgCard,
    accent,
    phaseColors,
    phaseNames,
    editingWorldId,
    editName,
    editDescription,
    setEditName,
    setEditDescription,
    onStartEdit,
    onSaveEdit,
    onSwitchWorld,
    onDuplicateWorld,
    onExportWorld,
    onRequestDeleteWorld,
}) => {
    const isGrandVoyager = themeId === 'grand-voyager';
    const dividerBorder = isLight
        ? 'border-[#c8a96e]/35'
        : isGrandVoyager
        ? 'border-[#2dd4bf]/25'
        : 'border-slate-700/70';

    return (
        <section className={`p-8 rounded-3xl border ${bgCard} shadow-2xl space-y-6`}>
            <div className={`flex items-center justify-between border-b ${dividerBorder} pb-4`}>
                <div className="flex items-center gap-3">
                    <Layers size={22} className={accent} />
                    <div>
                        <h3 className="text-lg font-serif font-black uppercase tracking-wide">
                            Multiverse Registry ({worlds.length} Realms)
                        </h3>
                        <p className="text-[11px] opacity-60 font-serif italic">
                            Seamlessly switch between worlds, fork campaigns, or archive ancient histories.
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {worlds.map((w) => {
                    const isCurrent = w.id === activeWorldId;
                    const phaseColor = phaseColors[w.worldPhase] || '#fef08a';
                    const isEditingThis = editingWorldId === w.id;

                    return (
                        <div
                            key={w.id}
                            className={`p-5 rounded-2xl border flex flex-col justify-between gap-4 transition-colors relative ${
                                isCurrent
                                    ? themeId === 'royal-codex'
                                        ? 'bg-[#70121e]/15 border-[#70121e] ring-1 ring-[#70121e]'
                                        : layoutMode === 'wiki'
                                        ? 'bg-[#b91c1c]/10 border-[#b91c1c] ring-1 ring-[#b91c1c]'
                                        : isGrandVoyager
                                        ? 'bg-[#2dd4bf]/10 border-[#2dd4bf]/60 ring-1 ring-[#2dd4bf]/40 shadow-lg'
                                        : 'bg-yellow-400/10 border-yellow-400/50 ring-1 ring-yellow-400/50 shadow-lg'
                                    : isLight
                                    ? 'bg-[#ede2cb]/70 border-[#c8a96e]/40 hover:border-[#c8a96e] text-[#2b1810]'
                                    : isGrandVoyager
                                    ? 'bg-[#061517]/70 border-[#2dd4bf]/20 hover:border-[#2dd4bf]/50'
                                    : 'bg-black/20 border-slate-700/70 hover:border-slate-500'
                            }`}
                        >
                            <div className="space-y-2">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex items-center gap-2 min-w-0 flex-1">
                                        <div
                                            className="w-3 h-3 rounded-full shrink-0 shadow-sm"
                                            style={{ backgroundColor: phaseColor }}
                                            title={phaseNames[w.worldPhase]}
                                        />
                                        {isEditingThis ? (
                                            <input
                                                type="text"
                                                value={editName}
                                                onChange={(e) => setEditName(e.target.value)}
                                                className={`px-2 py-1 rounded text-xs font-bold w-full outline-none ${
                                                    isLight
                                                        ? 'bg-white border border-[#c8a96e] text-[#2b1810]'
                                                        : 'bg-black/40 border border-amber-500/40 text-white'
                                                }`}
                                                autoFocus
                                            />
                                        ) : (
                                            <h4 className="font-serif font-black text-sm uppercase tracking-wider truncate">
                                                {w.name}
                                            </h4>
                                        )}
                                    </div>

                                    {isCurrent ? (
                                        <span
                                            className={`text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                                                themeId === 'royal-codex'
                                                    ? 'bg-[#70121e] text-[#fff8e7]'
                                                    : layoutMode === 'wiki'
                                                    ? 'bg-[#b91c1c] text-white'
                                                    : isGrandVoyager
                                                    ? 'bg-[#2dd4bf] text-[#061517]'
                                                    : 'bg-yellow-400 text-black'
                                            }`}
                                        >
                                            Active Realm
                                        </span>
                                    ) : (
                                        <button
                                            onClick={() => onSwitchWorld(w.id || activeWorldId)}
                                            className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-xl transition-colors flex items-center gap-1 ${
                                                isLight
                                                    ? 'bg-[#70121e]/15 hover:bg-[#70121e] text-[#70121e] hover:text-[#fff8e7] border border-[#c8a96e]/50'
                                                    : isGrandVoyager
                                                    ? 'bg-[#2dd4bf]/15 hover:bg-[#2dd4bf]/30 text-[#2dd4bf] border border-[#2dd4bf]/40'
                                                    : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-600'
                                            }`}
                                        >
                                            <span>Enter</span> <ArrowRight size={11} />
                                        </button>
                                    )}
                                </div>

                                {isEditingThis ? (
                                    <textarea
                                        rows={2}
                                        value={editDescription}
                                        onChange={(e) => setEditDescription(e.target.value)}
                                        placeholder="Realm synopsis..."
                                        className={`w-full px-2 py-1.5 rounded text-xs outline-none resize-none ${
                                            isLight
                                                ? 'bg-white border border-[#c8a96e] text-[#2b1810]'
                                                : 'bg-black/40 border border-amber-500/40 text-white'
                                        }`}
                                    />
                                ) : (
                                    <p className="text-xs opacity-60 font-serif italic line-clamp-2 min-h-[2rem]">
                                        {w.description || 'No synopsis recorded for this realm.'}
                                    </p>
                                )}

                                <div className="flex items-center gap-3 text-[10px] font-mono opacity-50 pt-1">
                                    <span>{w.entities?.length || 0} Entities</span>
                                    <span>•</span>
                                    <span>{w.mapConnections?.length || 0} Ley-Lines</span>
                                    <span>•</span>
                                    <span className="capitalize">{phaseNames[w.worldPhase] || w.worldPhase}</span>
                                </div>
                            </div>

                            {/* Actions Footer */}
                            <div className={`flex items-center justify-between pt-3 border-t ${dividerBorder} text-xs`}>
                                <div className="flex items-center gap-1.5">
                                    {isEditingThis ? (
                                        <button
                                            onClick={() => onSaveEdit(w.id || activeWorldId)}
                                            className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 font-bold flex items-center gap-1 text-[11px]"
                                        >
                                            <Check size={12} /> Save
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => onStartEdit(w)}
                                            className="p-1.5 rounded-lg hover:bg-amber-500/15 opacity-60 hover:opacity-100 transition-opacity"
                                            title="Rename / Edit Synopsis"
                                        >
                                            <Edit2 size={13} />
                                        </button>
                                    )}

                                    <button
                                        onClick={() => onDuplicateWorld(w.id || activeWorldId)}
                                        className="p-1.5 rounded-lg hover:bg-amber-500/15 opacity-60 hover:opacity-100 transition-opacity"
                                        title="Fork / Clone Realm"
                                    >
                                        <Copy size={13} />
                                    </button>

                                    <button
                                        onClick={() => onExportWorld(w.id)}
                                        className="p-1.5 rounded-lg hover:bg-amber-500/15 opacity-60 hover:opacity-100 transition-opacity"
                                        title="Export Realm JSON"
                                    >
                                        <Download size={13} />
                                    </button>
                                </div>

                                {worlds.length > 1 && (
                                    <button
                                        onClick={() => onRequestDeleteWorld(w)}
                                        className="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400 opacity-60 hover:opacity-100 transition-colors"
                                        title="Dissolve / Delete Realm"
                                    >
                                        <Trash2 size={13} />
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};
