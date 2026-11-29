import React from 'react';
import { Event, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, FormToggle, FantasyDatePicker, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { TraitListEditor } from '../TraitListEditor';
import { useTheme } from '../../../theme';
import { GroupRoleGroup } from '../GroupRoleGroup';
import { Anchor, Gem, Globe, Info, Scroll, Tent, Zap, Calendar, Sparkles } from 'lucide-react';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Event;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Event>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

const EVENT_PALETTE = [
    { hex: '#f59e0b', label: 'Amber (Historical / Lore)' },
    { hex: '#ef4444', label: 'Crimson (War / Cataclysm)' },
    { hex: '#10b981', label: 'Emerald (Discovery / Era)' },
    { hex: '#0284c7', label: 'Sky Blue (Peace / Treaty)' },
    { hex: '#8b5cf6', label: 'Violet (Arcane / Magic)' },
    { hex: '#ec4899', label: 'Rose (Dynasty / Coronation)' },
    { hex: '#64748b', label: 'Slate (Shadow / Mystery)' },
];

export const EventSpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { layoutMode, themeId } = useTheme();
    const world = useWorldStore(state => state.world);
    const calendar = world.timelineCalendar;
    const customPresets = world.customCalendarPresets;
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'event', key);
    const isWiki = layoutMode === 'wiki';
    const isRoyal = themeId === 'royal-codex';

    const textareaClass = isRoyal
        ? 'w-full bg-[#fbf8ef] border border-[#c8a96e]/60 rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-inner text-[#2b1810] font-serif focus:ring-1 focus:ring-[#70121e]'
        : isWiki
            ? 'w-full bg-white border border-[#d4c8af] rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-sm'
            : 'w-full bg-slate-800/40 border border-slate-700 rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-sm';

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${
        isRoyal ? 'text-[#451a03] font-serif font-bold' : isWiki ? 'text-[#854d0e] font-black' : 'text-slate-500 font-black'
    }`;
    return (
        <>
            {show('catalyst') && (
                <EditorGroup title="Catalyst, Key Beats & Outcome" icon={Sparkles}>
                    <FormInput label="Inciting Catalyst" value={entity.catalyst || ''} placeholder="What sparked this event..." onChange={(v: string) => onUpdate({ ...entity, catalyst: v })} gridSpan={6} />
                    <FormInput label="Outcome / Resolution" value={entity.outcome || ''} placeholder="Who prevailed or what changed..." onChange={(v: string) => onUpdate({ ...entity, outcome: v })} gridSpan={6} />
                    <FormInput label="Casualties & Aftermath" value={entity.casualtiesAndImpact || ''} placeholder="Losses, territorial shifts, long-term fallout..." onChange={(v: string) => onUpdate({ ...entity, casualtiesAndImpact: v })} gridSpan={12} />
                    <TraitListEditor
                        label="Key Turning Points / Scene Beats"
                        value={entity.keyBeats || ''}
                        onChange={val => onUpdate({ ...entity, keyBeats: val })}
                        placeholder="Add major beat or turning point..."
                        gridSpan={12}
                        suggestionCategory="event"
                        suggestions={mergeSuggestions(['Ambush at Dawn', 'Betrayal', 'Reinforcements Arrive', 'Treaty Signed', 'Artifact Activated'], customSuggestions['event'])}
                    />
                </EditorGroup>
            )}

            <EditorGroup title="Basic" icon={Info}>
                <FormInput label="Event type" value={entity.eventType || ""} options={['Battle', 'Ceremony', 'Festival', 'Disaster', 'Treaty', 'Infiltration', 'Discovery', 'Assassination', 'Coronation']} onChange={(v: string) => onUpdate({ ...entity, eventType: v })} gridSpan={6} />

                <div className="col-span-12 lg:col-span-6 space-y-1.5 flex flex-col justify-center">
                    <label className={labelClass}>Timeline Color</label>
                    <div className="flex items-center gap-2 flex-wrap py-1">
                        {EVENT_PALETTE.map(c => {
                            const isSelected = (entity.color || '#f59e0b').toLowerCase() === c.hex.toLowerCase();
                            return (
                                <button
                                    key={c.hex}
                                    type="button"
                                    onClick={() => onUpdate({ ...entity, color: c.hex })}
                                    className={`w-6 h-6 rounded-full border transition-all hover:scale-110 flex items-center justify-center cursor-pointer ${
                                        isSelected ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-slate-900 scale-110 shadow-sm' : 'opacity-75 hover:opacity-100'
                                    }`}
                                    style={{ backgroundColor: c.hex, borderColor: 'rgba(255,255,255,0.25)' }}
                                    title={c.label}
                                />
                            );
                        })}
                        <div className="relative flex items-center gap-1.5 ml-2 pl-2 border-l border-white/10">
                            <input
                                type="color"
                                value={entity.color || '#f59e0b'}
                                onChange={e => onUpdate({ ...entity, color: e.target.value })}
                                className="w-6 h-6 rounded-md cursor-pointer bg-transparent border-0 p-0"
                                title="Custom color hex"
                            />
                            <span className="text-[10px] font-mono opacity-60 uppercase">{entity.color || '#f59e0b'}</span>
                        </div>
                    </div>
                </div>

                {/* ── DEDICATED DATE COMPOSER & CALENDAR SYSTEM CONVERTER ── */}
                <FantasyDatePicker
                    startDate={entity.startDate || ""}
                    endDate={entity.endDate || ""}
                    onChangeStartDate={(v: string) => onUpdate({ ...entity, startDate: v })}
                    onChangeEndDate={(v: string) => onUpdate({ ...entity, endDate: v })}
                    activeCalendar={calendar ?? undefined}
                    customPresets={customPresets ?? undefined}
                />

                <SmartSelect label="Connected to Myths, legends and stories" ids={entity.pairedMyths || []} type="myth" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedMyths: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Details" icon={Scroll}>
                <FormInput label="Amount of participants" value={entity.participants || ""} onChange={(v: string) => onUpdate({ ...entity, participants: v })} />
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Secrets / Spoilers / DM Notes</label>
                    <MarkdownEditor
                        value={entity.spoilerNotes || ''}
                        onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="Hidden conspirators, true causes, or secret aftermath..."
                    />
                </div>
            </EditorGroup>
            <EditorGroup title="Connections" icon={Globe}>
                <SmartSelect label="Prominent Actors" ids={entity.pairedCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Locations" ids={entity.pairedLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedLocations: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to other Events" ids={entity.pairedEvents || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEvents: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affected or involved Species/Races/Flora/Fauna" ids={entity.pairedRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedRaces: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Involved Organizations/Other groups" ids={entity.connectedOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedOtherGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Boons" ids={entity.pairedConditionsPositive || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsPositive: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Afflictions" ids={entity.pairedConditionsNegative || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsNegative: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Other conditions" ids={entity.pairedConditionsOther || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsOther: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Possessions" icon={Gem}>
                <SmartSelect label="Connected to Items" ids={entity.pairedItems || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItems: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Traditions" icon={Tent}>
                <SmartSelect label="Connected to Cultures/Art" ids={entity.relatedCultures || []} type="culture" all={allEntities} onChange={(ids) => onUpdate({ ...entity, relatedCultures: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Governance" icon={Anchor}>
                <SmartSelect label="Involved Ideologies/Political groups" ids={entity.connectedPolitical || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedPolitical: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Involved Teachings/Religious groups" ids={entity.connectedReligious || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedReligious: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Involved Schools of Magic/Magical groups" ids={entity.connectedMagical || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedMagical: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Involved Sciences/Technological groups" ids={entity.connectedTech || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedTech: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Stats" icon={Zap}>
                <SmartSelect label="Skills/Other connected to the Event" ids={entity.pairedSkills || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkills: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Spells connected to the Event" ids={entity.pairedSpells || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSpells: ids })} onCreate={onCreateNew} />
            </EditorGroup>
        </>
    );
};
