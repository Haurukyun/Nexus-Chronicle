import React from 'react';
import { Item, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, FormToggle, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { TraitListEditor } from '../TraitListEditor';
import { useTheme } from '../../../theme';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';
import {
    Anchor, Gem, Globe, Info, Scroll, Sparkles, Tent, Zap,
    Star, Package, Lock
} from 'lucide-react';

interface Props {
    entity: Item;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Item>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

const RARITY_OPTIONS = ['Common', 'Uncommon', 'Rare', 'Very Rare', 'Legendary', 'Artifact', 'Unique', 'Cursed', 'Divine', 'Unknown'];
const ITEM_TYPE_OPTIONS = [
    'Weapon', 'Armour', 'Shield', 'Wondrous Item', 'Tool', 'Consumable', 'Potion',
    'Scroll', 'Ring', 'Wand', 'Staff', 'Artifact', 'Clothing', 'Jewellery',
    'Vehicle', 'Relic', 'Instrument', 'Book / Tome', 'Key', 'Technology', 'Other',
];
const FEATURE_SUGGESTIONS = [
    'Sentient', 'Cursed', 'Requires attunement', 'Glows in darkness', 'Grants invisibility',
    'Speaks in a language', 'Grows stronger with use', 'Absorbs spells', 'Bound to bearer',
    'Indestructible', 'Self-repairing', 'Changes form', 'Has a unique resonance',
];

export const ItemSpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { layoutMode, themeId } = useTheme();
    const isWiki = layoutMode === 'wiki';
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'item', key);

    const textareaClass = isRoyal
        ? 'w-full bg-[#fbf8ef] border border-[#c8a96e]/60 rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-inner text-[#2b1810] font-serif focus:ring-1 focus:ring-[#70121e]'
        : isWiki
            ? 'w-full bg-white border border-[#d4c8af] rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-sm'
            : 'w-full bg-slate-800/40 border border-slate-700 rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-sm';

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${
        isRoyal ? 'text-[#451a03] font-serif font-bold' : isWiki ? 'text-[#854d0e] font-black' : 'text-slate-500 font-black'
    }`;

    // ── Chip selectors ─────────────────────────────────────────────────────
    const ChipRow = ({ label, options, value, onChange }: {
        label: string; options: string[]; value: string; onChange: (v: string) => void;
    }) => (
        <div className="lg:col-span-3">
            <label className={labelClass}>{label}</label>
            <div className="flex flex-wrap gap-2 mt-1">
                {options.map(opt => {
                    const active = value === opt;
                    return (
                        <button
                            key={opt}
                            type="button"
                            onClick={() => onChange(active ? '' : opt)}
                            className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${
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
                {value && !options.includes(value) && (
                    <button
                        type="button"
                        onClick={() => onChange('')}
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${
                            isRoyal
                                ? 'bg-[#70121e] text-[#fff8e7] border-[#c8a96e]'
                                : 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40'
                        }`}
                    >
                        {value} ✕
                    </button>
                )}
            </div>
            {/* Custom value input for unlisted rarities */}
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
            {/* ── Vitals ──────────────────────────────────────────────── */}
            <EditorGroup title="Item Vitals" icon={Star}>
                <ChipRow
                    label="Rarity"
                    options={RARITY_OPTIONS}
                    value={entity.itemRarity || ''}
                    onChange={v => onUpdate({ ...entity, itemRarity: v })}
                />
                <ChipRow
                    label="Item Type / Category"
                    options={ITEM_TYPE_OPTIONS}
                    value={entity.itemType || ''}
                    onChange={v => onUpdate({ ...entity, itemType: v })}
                />
                <div className="lg:col-span-3 flex flex-col gap-3">
                    {show('weightAndSize') && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <FormInput
                                label="Item Origin"
                                value={entity.itemOrigin || ''}
                                options={['Forged', 'Grown', 'Manufactured', 'Relic', 'Alchemical', 'Conjured']}
                                onChange={(v: string) => onUpdate({ ...entity, itemOrigin: v })}
                            />
                            <FormInput
                                label="Weight & Dimensions"
                                value={entity.weightAndSize || ''}
                                placeholder="e.g. 3 lbs, One-handed, Pocket-sized..."
                                onChange={(v: string) => onUpdate({ ...entity, weightAndSize: v })}
                            />
                        </div>
                    )}
                    <FormToggle
                        label="Requires Attunement"
                        checked={entity.attunementRequired || false}
                        onChange={v => onUpdate({ ...entity, attunementRequired: v })}
                    />
                    {entity.attunementRequired && (
                        <FormInput
                            label="Attunement Notes (conditions, classes, lore)"
                            value={entity.attunementNotes || ''}
                            onChange={v => onUpdate({ ...entity, attunementNotes: v })}
                        />
                    )}
                </div>
            </EditorGroup>

            {/* ── Governance ──────────────────────────────────────────── */}
            <EditorGroup title="Governance" icon={Anchor}>
                <SmartSelect label="Capable of utilizing Spells/Magic" ids={entity.pairedMagic || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedMagic: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Ideologies/Political groups" ids={entity.pairedConnectedPolGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedPolGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Teachings/Religious groups" ids={entity.pairedConnectedRelGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedRelGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Schools of Magic/Magical groups" ids={entity.pairedConnectedMagicGroups || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedMagicGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Sciences/Technological groups" ids={entity.pairedConnectedTechGroups || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedTechGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            {/* ── Possessions ─────────────────────────────────────────── */}
            <EditorGroup title="Possessions" icon={Gem}>
                <SmartSelect label="Connected to Currencies" ids={entity.pairedCurrencies || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedCurrencies: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Related to other Items" ids={entity.pairedItems || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItems: ids })} onCreate={onCreateNew} />
                <FormInput label="Cost in different Currencies" value={entity.priceInCurrencies || ""} onChange={(v: string) => onUpdate({ ...entity, priceInCurrencies: v })} />
                <SmartSelect label="Resources/Materials the Item is made of" ids={entity.pairedResourcesMade || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedResourcesMade: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Resources/Materials the Item produces" ids={entity.pairedResourcesProduced || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedResourcesProduced: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            {/* ── Features (now a TraitListEditor) ────────────────────── */}
            <EditorGroup title="Prominent Features" icon={Sparkles}>
                <TraitListEditor
                    label="Notable Properties & Features"
                    value={entity.features || ''}
                    onChange={v => onUpdate({ ...entity, features: v })}
                    suggestions={mergeSuggestions(FEATURE_SUGGESTIONS, customSuggestions['item'])}
                    gridSpan={12}
                />
            </EditorGroup>

            {/* ── Traditions ──────────────────────────────────────────── */}
            <EditorGroup title="Traditions" icon={Tent}>
                <SmartSelect label="Connected to Cultures/Art" ids={entity.relatedCultures || []} type="culture" all={allEntities} onChange={(ids) => onUpdate({ ...entity, relatedCultures: ids })} onCreate={onCreateNew} />
                {show('traditions') && (
                    <div className="col-span-12 space-y-1.5">
                        <label className={labelClass}>Traditions &amp; Lore</label>
                        <MarkdownEditor
                            value={entity.traditions || ''}
                            onChange={v => onUpdate({ ...entity, traditions: v })}
                            allEntities={allEntities}
                            minHeight="h-36"
                            placeholder="Rituals, forging customs, or cultural legends..."
                        />
                    </div>
                )}
            </EditorGroup>

            {/* ── Connections ─────────────────────────────────────────── */}
            <EditorGroup title="Connections" icon={Globe}>
                <SmartSelect label="Involved in Events" ids={entity.pairedEvents || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEvents: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Causing Boons" ids={entity.pairedConditionsPositive || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsPositive: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Causing Afflictions" ids={entity.pairedConditionsNegative || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsNegative: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Causing Other conditions" ids={entity.pairedConditionsOther || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsOther: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affected by Afflictions/Boons/Conditions" ids={entity.pairedConditionsAfflicting || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsAfflicting: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Characters" ids={entity.pairedConnectedCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Locations" ids={entity.pairedConnectedLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedLocations: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Species/Races/Flora/Fauna" ids={entity.pairedConnectedRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedRaces: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to by Occupations/Classes" ids={entity.pairedConnectedProfessions || []} type="occupation" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedProfessions: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Organizations/Other groups" ids={entity.pairedConnectedOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedOtherGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            {/* ── Basic ───────────────────────────────────────────────── */}
            <EditorGroup title="Basic" icon={Info}>
                <SmartSelect label="Involved in Myths, legends and stories" ids={entity.pairedMyths || []} type="myth" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedMyths: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Allows for usage of Skills/Spells/Other" ids={entity.pairedSkillsUsing || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkillsUsing: ids })} onCreate={onCreateNew} />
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
                        placeholder="Hidden curses, true owners, or secret activation commands..."
                    />
                </div>
            </EditorGroup>

            {/* ── Stats ───────────────────────────────────────────────── */}
            <EditorGroup title="Stats" icon={Zap}>
                <FormInput label="Stats/Attributes required" value={entity.statsListRequired || ""} onChange={(v: string) => onUpdate({ ...entity, statsListRequired: v })} />
                <FormInput label="Stats/Attributes provided" value={entity.statsList || ""} onChange={(v: string) => onUpdate({ ...entity, statsList: v })} />
                <SmartSelect label="Commonly used with Skills/Spells/Other" ids={entity.pairedSkillsCommon || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkillsCommon: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Created by Skills/Spells/Other" ids={entity.pairedSkillsCreate || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkillsCreate: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Skills/Spells/Other requiring this Item" ids={entity.pairedSkillsRequire || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkillsRequire: ids })} onCreate={onCreateNew} />
            </EditorGroup>
        </>
    );
};
