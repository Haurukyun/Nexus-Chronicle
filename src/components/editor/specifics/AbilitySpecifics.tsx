import React from 'react';
import { Ability, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, FormToggle, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { TraitListEditor } from '../TraitListEditor';
import { useTheme } from '../../../theme';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';
import {
    Anchor, Gem, Globe, Info, Scroll, Sparkles, Tent, Zap,
    BookOpen, Clock, Target, Layers
} from 'lucide-react';

interface Props {
    entity: Ability;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Ability>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

const SCHOOL_OPTIONS = [
    'Abjuration', 'Conjuration', 'Divination', 'Enchantment', 'Evocation',
    'Illusion', 'Necromancy', 'Transmutation', 'Universal',
    'Blood Magic', 'Nature / Druidic', 'Psychic', 'Shadow', 'Time', 'Void',
    'Combat', 'Support', 'Utility', 'Passive', 'Racial',
];
const CASTING_TIME_OPTIONS = [
    '1 Action', 'Bonus Action', 'Reaction', '1 Minute', '10 Minutes',
    '1 Hour', '8 Hours', '24 Hours', 'Instantaneous', 'Passive', 'Varies',
];
const RANGE_OPTIONS = [
    'Self', 'Touch', '5 ft', '10 ft', '30 ft', '60 ft', '90 ft', '120 ft',
    '150 ft', '300 ft', '1 mile', 'Sight', 'Unlimited', 'Varies',
];
const DURATION_OPTIONS = [
    'Instantaneous', '1 Round', '1 Minute', '10 Minutes', '1 Hour',
    '8 Hours', '24 Hours', '7 Days', 'Until Dispelled', 'Concentration',
    'Concentration, up to 1 min', 'Concentration, up to 10 min',
    'Concentration, up to 1 hr', 'Permanent', 'Varies',
];
const TRAIT_SUGGESTIONS = [
    'Requires line of sight', 'Requires verbal component', 'Requires somatic component',
    'Requires material component', 'Can be overcharged', 'Has a recharge condition',
    'Scales with caster level', 'Affects an area', 'Persistent effect', 'Reversible',
    'Leaves a visible mark', 'Causes side effects on failure', 'Charges multiple targets',
];

export const AbilitySpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { layoutMode, themeId } = useTheme();
    const isWiki = layoutMode === 'wiki';
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'ability', key);

    const textareaClass = isRoyal
        ? 'w-full bg-[#fbf8ef] border border-[#c8a96e]/60 rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-inner text-[#2b1810] font-serif focus:ring-1 focus:ring-[#70121e]'
        : isWiki
            ? 'w-full bg-white border border-[#d4c8af] rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-sm'
            : 'w-full bg-slate-800/40 border border-slate-700 rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-sm';

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${
        isRoyal ? 'text-[#451a03] font-serif font-bold' : isWiki ? 'text-[#854d0e] font-black' : 'text-slate-500 font-black'
    }`;

    const ChipRow = ({ label, options, value, onChange }: {
        label: string; options: string[]; value: string; onChange: (v: string) => void;
    }) => (
        <div className="lg:col-span-3">
            <label className={labelClass}>{label}</label>
            <div className="flex flex-wrap gap-1.5 mt-1">
                {options.map(opt => {
                    const active = value === opt;
                    return (
                        <button
                            key={opt}
                            type="button"
                            onClick={() => onChange(active ? '' : opt)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all ${
                                active
                                    ? isRoyal
                                        ? 'bg-[#70121e] text-[#fff8e7] border-[#c8a96e]'
                                        : 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40'
                                    : isRoyal
                                        ? 'bg-[#fbf8ef] text-[#2b1810]/70 border-[#c8a96e]/40 hover:border-[#c8a96e]'
                                        : 'bg-slate-700/40 text-slate-400 border-slate-600/40 hover:border-slate-500'
                            }`}
                        >
                            {opt}
                        </button>
                    );
                })}
            </div>
            <input
                type="text"
                className={`mt-2 w-full max-w-xs text-xs rounded-lg px-3 py-1.5 border outline-none ${
                    isRoyal
                        ? 'bg-[#fbf8ef] border-[#c8a96e]/40 text-[#2b1810] font-serif focus:ring-1 focus:ring-[#70121e]'
                        : 'bg-slate-800/40 border-slate-600 text-inherit focus:ring-1 focus:ring-yellow-500'
                }`}
                placeholder="Custom value…"
                value={value}
                onChange={e => onChange(e.target.value)}
            />
        </div>
    );

    return (
        <>
            {/* ── Spell / Skill Profile ────────────────────────────────── */}
            <EditorGroup title="Spell / Skill Profile" icon={BookOpen}>
                <ChipRow
                    label="School / Discipline"
                    options={SCHOOL_OPTIONS}
                    value={entity.spellSchool || ''}
                    onChange={v => onUpdate({ ...entity, spellSchool: v })}
                />
                <div className="lg:col-span-3">
                    <FormInput
                        label="Required Components (e.g. V, S, M — gold dust worth 50 gp)"
                        value={entity.spellComponents || ''}
                        onChange={v => onUpdate({ ...entity, spellComponents: v })}
                    />
                </div>
                <ChipRow
                    label="Casting Time / Activation"
                    options={CASTING_TIME_OPTIONS}
                    value={entity.castingTime || ''}
                    onChange={v => onUpdate({ ...entity, castingTime: v })}
                />
                <ChipRow
                    label="Range"
                    options={RANGE_OPTIONS}
                    value={entity.spellRange || ''}
                    onChange={v => onUpdate({ ...entity, spellRange: v })}
                />
                <ChipRow
                    label="Duration"
                    options={DURATION_OPTIONS}
                    value={entity.spellDuration || ''}
                    onChange={v => onUpdate({ ...entity, spellDuration: v })}
                />
                {show('manaOrCost') && (
                    <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormInput
                            label="Mana / Stamina / Cooldown Cost"
                            value={entity.manaOrCost || ''}
                            placeholder="e.g. 20 MP, 1/Short Rest, High Fatigue..."
                            onChange={(v: string) => onUpdate({ ...entity, manaOrCost: v })}
                        />
                        <FormInput
                            label="Damage / Effect Scale"
                            value={entity.damageOrEffectScale || ''}
                            placeholder="e.g. 3d8 Fire, 30ft Cone, Rank 4 Tier..."
                            onChange={(v: string) => onUpdate({ ...entity, damageOrEffectScale: v })}
                        />
                    </div>
                )}
            </EditorGroup>

            {/* ── Stats ───────────────────────────────────────────────── */}
            <EditorGroup title="Stats" icon={Zap}>
                <FormInput label="Stats/Attributes required" value={entity.statsListRequired || ""} onChange={(v: string) => onUpdate({ ...entity, statsListRequired: v })} />
                <FormInput label="Stats/Attributes provided" value={entity.statsListProvided || ""} onChange={(v: string) => onUpdate({ ...entity, statsListProvided: v })} />
                <FormInput label="Complexity to use" value={entity.levelSkill || ""} onChange={(v: string) => onUpdate({ ...entity, levelSkill: v })} />
                <SmartSelect label="Related Skills/Spells/Other" ids={entity.pairedSkills || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkills: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Prerequisites Skills/Spells/Other" ids={entity.prerequisiteSkills || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, prerequisiteSkills: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Required by Skills/Spells/Other" ids={entity.postrequisiteSkills || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, postrequisiteSkills: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Items capable of using this Skills/Spells/Other" ids={entity.pairedItemsUsing || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItemsUsing: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Characters" ids={entity.pairedCharacterSkills || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedCharacterSkills: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Locations/Geography" ids={entity.pairedLocationsSkills || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedLocationsSkills: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Species/Races/Flora/Fauna" ids={entity.pairedRacesSkills || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedRacesSkills: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Skills/Other connected to Events" ids={entity.pairedEventSkills || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEventSkills: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Spells connected to Events" ids={entity.pairedEventSpells || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEventSpells: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Organizations/Other groups" ids={entity.pairedOtherGroupsSkills || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedOtherGroupsSkills: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            {/* ── Traits (now a TraitListEditor) ──────────────────────── */}
            <EditorGroup title="Traits & Effects" icon={Sparkles}>
                <TraitListEditor
                    label="Unique / Defining Features & Effects"
                    value={entity.traits || ''}
                    onChange={v => onUpdate({ ...entity, traits: v })}
                    suggestions={mergeSuggestions(TRAIT_SUGGESTIONS, customSuggestions['ability'])}
                    gridSpan={12}
                />
            </EditorGroup>

            {/* ── Basic ───────────────────────────────────────────────── */}
            <EditorGroup title="Basic" icon={Info}>
                <FormInput label="Type" value={entity.typeSkill || ""} onChange={(v: string) => onUpdate({ ...entity, typeSkill: v })} />
                <SmartSelect label="Connected to Myths/Legends/Stories" ids={entity.pairedMyths || []} type="myth" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedMyths: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            {/* ── Possessions ─────────────────────────────────────────── */}
            <EditorGroup title="Possessions" icon={Gem}>
                <SmartSelect label="Commonly used with Items" ids={entity.pairedItemsCommon || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItemsCommon: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Required Items" ids={entity.pairedItemsRequire || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItemsRequire: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Created Items" ids={entity.pairedItemsCreate || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItemsCreate: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Required Resources/Materials" ids={entity.pairedResourcesRequire || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedResourcesRequire: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Created Resources/Materials" ids={entity.pairedResourcesCreate || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedResourcesCreate: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            {/* ── Connections ─────────────────────────────────────────── */}
            <EditorGroup title="Connections" icon={Globe}>
                <SmartSelect label="Commonly used by Occupations/Classes" ids={entity.pairedConnectedProfessions || []} type="occupation" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedProfessions: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Causing following Boons" ids={entity.pairedConditionsPositive || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsPositive: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Causing following Afflictions" ids={entity.pairedConditionsNegative || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsNegative: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Causing following Other conditions" ids={entity.pairedConditionsOther || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsOther: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            {/* ── Traditions ──────────────────────────────────────────── */}
            <EditorGroup title="Traditions" icon={Tent}>
                <SmartSelect label="Connected to Cultures/Art" ids={entity.relatedCultures || []} type="culture" all={allEntities} onChange={(ids) => onUpdate({ ...entity, relatedCultures: ids })} onCreate={onCreateNew} />
                {show('traditions') && (
                    <div className="col-span-12 space-y-1.5">
                        <label className={labelClass}>Lore &amp; Origins</label>
                        <MarkdownEditor
                            value={entity.traditions || ''}
                            onChange={v => onUpdate({ ...entity, traditions: v })}
                            allEntities={allEntities}
                            minHeight="h-36"
                            placeholder="Historical origins, lineage rituals, or casting traditions..."
                        />
                    </div>
                )}
            </EditorGroup>

            {/* ── Details ─────────────────────────────────────────────── */}
            <EditorGroup title="Secrets & Spoiling Lore" icon={Scroll}>
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Secrets / Spoilers / DM Notes</label>
                    <MarkdownEditor
                        value={entity.spoilerNotes || ''}
                        onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="Hidden side-effects, secret counters, or forbidden variations..."
                    />
                </div>
            </EditorGroup>

            {/* ── Governance ──────────────────────────────────────────── */}
            <EditorGroup title="Governance" icon={Anchor}>
                <SmartSelect label="Connected to Ideologies/Political groups" ids={entity.pairedPoliticalGroupsSkills || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedPoliticalGroupsSkills: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Teachings/Religious groups" ids={entity.pairedReligiousGroupsSkills || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedReligiousGroupsSkills: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Schools of Magic/Magical groups" ids={entity.pairedMagicGroupsSkills || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedMagicGroupsSkills: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Sciences/Technological groups" ids={entity.pairedTechGroupsSkills || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedTechGroupsSkills: ids })} onCreate={onCreateNew} />
            </EditorGroup>
        </>
    );
};
