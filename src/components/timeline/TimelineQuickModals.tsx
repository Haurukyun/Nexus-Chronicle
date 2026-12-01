import React from 'react';
import { Compass, Bookmark, Sparkles, Clock, X } from 'lucide-react';
import { FantasyEra } from '../../types';
import { formatYearWithEra } from '../../utils/timelineUtils';
import { VectorFiligreeCorner } from '../ui/VectorFiligreeCorner';

interface ChronosQuickAddModalProps {
    year: number | null;
    eras: FantasyEra[];
    isLightCanvas: boolean;
    isRoyal: boolean;
    isVoyager: boolean;
    onClose: () => void;
    onAddMilestone: (year: number) => void;
    onQuickCreateEvent: (year: number) => void;
    onSetCurrentYear: (year: number) => void;
    onJumpToYear: (year: number) => void;
}

export const ChronosQuickAddModal: React.FC<ChronosQuickAddModalProps> = ({
    year,
    eras,
    isLightCanvas,
    isRoyal,
    isVoyager,
    onClose,
    onAddMilestone,
    onQuickCreateEvent,
    onSetCurrentYear,
    onJumpToYear,
}) => {
    if (year === null) return null;

    const modalSurface = isLightCanvas
        ? isRoyal
            ? 'bg-[#fcfaf5] border-[#c8a96e] text-[#2b1810]'
            : 'bg-[#fdfcf0] border-[#d4c8af] text-[#2b1810]'
        : isVoyager
        ? 'bg-[#061517]/95 border-[#2dd4bf]/50 text-[#f5e9d0]'
        : 'bg-slate-900/95 border-slate-700 text-white';

    const dividerBorder = isLightCanvas
        ? 'border-[#c8a96e]/35'
        : isVoyager
        ? 'border-[#2dd4bf]/25'
        : 'border-slate-700';

    const actionRowCls = isLightCanvas
        ? 'bg-white border-[#d4c8af] hover:border-[#70121e] hover:bg-amber-50/60'
        : isVoyager
        ? 'bg-[#0d2225]/70 border-[#2dd4bf]/25 hover:bg-[#0d2225] hover:border-[#2dd4bf]/50'
        : 'bg-slate-800/70 border-slate-700 hover:bg-slate-800 hover:border-slate-500';

    const filigreeColor = isRoyal ? '#c8a96e' : isVoyager ? '#2dd4bf' : isLightCanvas ? '#d4c8af' : '#fef08a';

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className={`relative w-full max-w-sm p-5 rounded-3xl border shadow-2xl animate-in zoom-in-95 duration-150 ${modalSurface}`}
                onClick={(e) => e.stopPropagation()}
            >
                <VectorFiligreeCorner position="top-left" size={14} color={filigreeColor} className="absolute top-2.5 left-2.5 opacity-60 pointer-events-none" />
                <VectorFiligreeCorner position="top-right" size={14} color={filigreeColor} className="absolute top-2.5 right-2.5 opacity-60 pointer-events-none" />

                <div className={`flex items-center justify-between pb-3 border-b ${dividerBorder} mb-3`}>
                    <div className="flex items-center gap-2">
                        <Compass size={16} className={isVoyager ? 'text-[#2dd4bf]' : isRoyal ? 'text-[#70121e]' : 'text-[#fef08a]'} />
                        <h3 className="font-serif font-black text-sm uppercase tracking-wider">
                            Chronos Rail • Year {year}
                        </h3>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1 rounded-lg hover:bg-amber-500/15 transition-colors opacity-60 hover:opacity-100"
                    >
                        <X size={14} />
                    </button>
                </div>

                <p className="text-xs opacity-75 mb-4 font-sans leading-relaxed">
                    Fast-action temporal weaver for Year <strong className="font-mono text-amber-500">{year}</strong> ({formatYearWithEra(year, eras)}):
                </p>

                <div className="space-y-2">
                    <button
                        type="button"
                        onClick={() => onAddMilestone(year)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors text-left ${actionRowCls}`}
                    >
                        <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
                            <Bookmark size={14} />
                        </div>
                        <div>
                            <div className="font-bold">Add Milestone Pin</div>
                            <div className="text-[10px] opacity-60">Plant a pivotal diamond marker at Year {year}</div>
                        </div>
                    </button>

                    <button
                        type="button"
                        onClick={() => onQuickCreateEvent(year)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors text-left ${actionRowCls}`}
                    >
                        <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-500 flex items-center justify-center shrink-0">
                            <Sparkles size={14} />
                        </div>
                        <div>
                            <div className="font-bold">Record Historical Event</div>
                            <div className="text-[10px] opacity-60">Create event entity starting Year {year}</div>
                        </div>
                    </button>

                    <button
                        type="button"
                        onClick={() => onSetCurrentYear(year)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors text-left ${actionRowCls}`}
                    >
                        <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">
                            <Clock size={14} />
                        </div>
                        <div>
                            <div className="font-bold">Set Current Year Playhead</div>
                            <div className="text-[10px] opacity-60">Move "The Present" playhead to Year {year}</div>
                        </div>
                    </button>

                    <button
                        type="button"
                        onClick={() => onJumpToYear(year)}
                        className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors text-left opacity-75 hover:opacity-100 hover:bg-amber-500/10"
                    >
                        <div className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                            <Compass size={14} />
                        </div>
                        <span>Center Camera View Here</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

interface PlayheadYearModalProps {
    isOpen: boolean;
    currentYearInput: string;
    setCurrentYearInput: (val: string) => void;
    isLightCanvas: boolean;
    isRoyal: boolean;
    isVoyager: boolean;
    onClose: () => void;
    onSave: (yearNum: number) => void;
}

export const PlayheadYearModal: React.FC<PlayheadYearModalProps> = ({
    isOpen,
    currentYearInput,
    setCurrentYearInput,
    isLightCanvas,
    isRoyal,
    isVoyager,
    onClose,
    onSave,
}) => {
    if (!isOpen) return null;

    const modalSurface = isLightCanvas
        ? isRoyal
            ? 'bg-[#fcfaf5] border-[#c8a96e] text-[#2b1810]'
            : 'bg-[#fdfcf0] border-[#d4c8af] text-[#2b1810]'
        : isVoyager
        ? 'bg-[#061517]/95 border-[#2dd4bf]/50 text-[#f5e9d0]'
        : 'bg-slate-900/95 border-slate-700 text-white';

    const dividerBorder = isLightCanvas
        ? 'border-[#c8a96e]/35'
        : isVoyager
        ? 'border-[#2dd4bf]/25'
        : 'border-slate-700';

    const filigreeColor = isRoyal ? '#c8a96e' : isVoyager ? '#2dd4bf' : isLightCanvas ? '#d4c8af' : '#fef08a';

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className={`relative w-full max-w-sm p-5 rounded-3xl border shadow-2xl animate-in zoom-in-95 duration-150 ${modalSurface}`}
                onClick={(e) => e.stopPropagation()}
            >
                <VectorFiligreeCorner position="top-left" size={14} color={filigreeColor} className="absolute top-2.5 left-2.5 opacity-60 pointer-events-none" />
                <VectorFiligreeCorner position="top-right" size={14} color={filigreeColor} className="absolute top-2.5 right-2.5 opacity-60 pointer-events-none" />

                <div className={`flex items-center justify-between pb-3 border-b ${dividerBorder} mb-3`}>
                    <div className="flex items-center gap-2">
                        <Clock size={16} className="text-emerald-400" />
                        <h3 className="font-serif font-black text-sm uppercase tracking-wider">
                            Set Current Year Playhead
                        </h3>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1 rounded-lg hover:bg-amber-500/15 transition-colors opacity-60 hover:opacity-100"
                    >
                        <X size={14} />
                    </button>
                </div>

                <p className="text-xs opacity-70 mb-3 font-sans leading-relaxed">
                    Anchors the in-world present year marker across the Chronos timeline and campaign journals.
                </p>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        const num = parseInt(currentYearInput, 10);
                        if (!isNaN(num)) {
                            onSave(num);
                        }
                    }}
                    className="space-y-4"
                >
                    <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider opacity-60 block mb-1">
                            In-World Year (Numeric)
                        </label>
                        <input
                            type="number"
                            value={currentYearInput}
                            onChange={(e) => setCurrentYearInput(e.target.value)}
                            placeholder="e.g. 1492"
                            className={`w-full px-4 py-2.5 rounded-xl border text-sm font-mono font-bold focus:outline-none ${
                                isLightCanvas
                                    ? 'bg-white border-[#c8a96e] text-[#2b1810]'
                                    : isVoyager
                                    ? 'bg-[#0d2225] border-[#2dd4bf]/40 text-[#f5e9d0]'
                                    : 'bg-slate-950 border-slate-700 text-white'
                            }`}
                            autoFocus
                        />
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-3.5 py-2 rounded-xl text-xs font-bold uppercase opacity-60 hover:opacity-100"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white shadow-md transition-colors"
                        >
                            Save Playhead
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
