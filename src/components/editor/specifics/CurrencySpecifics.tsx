import React from 'react';
import { Currency, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { TraitListEditor } from '../TraitListEditor';
import { useTheme } from '../../../theme';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';
import { Anchor, Gem, Globe, Scroll, Sparkles } from 'lucide-react';

interface Props {
    entity: Currency;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Currency>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

export const CurrencySpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'currency', key);

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${
        isRoyal ? 'text-[#451a03] font-serif font-bold' : 'text-slate-500 font-black opacity-75'
    }`;

    return (
        <>
            <EditorGroup title="Possessions" icon={Gem}>
                {show('denominations') && (
                    <>
                        <FormInput label="Backing & Value" value={entity.backingAndValue || ''} placeholder="Gold standard, mana-backed, fiat decree..." onChange={(v: string) => onUpdate({ ...entity, backingAndValue: v })} gridSpan={4} />
                        <FormInput label="Issuing Authority" value={entity.issuingAuthority || ''} placeholder="Royal Mint, Merchant Guild, Central Bank..." onChange={(v: string) => onUpdate({ ...entity, issuingAuthority: v })} gridSpan={4} />
                        <FormInput label="Counterfeit Protection" value={entity.counterfeitProtection || ''} placeholder="Arcane seals, alloy weight, serials..." onChange={(v: string) => onUpdate({ ...entity, counterfeitProtection: v })} gridSpan={4} />
                        <TraitListEditor
                            label="Denominations & Conversions"
                            value={entity.denominations || ''}
                            onChange={val => onUpdate({ ...entity, denominations: val })}
                            placeholder="Add denomination (e.g. 1 Gold Crown = 100 Silver Marks)..."
                            gridSpan={12}
                            suggestionCategory="currency"
                            suggestions={mergeSuggestions(['1 Gold = 100 Silver', '1 Silver = 10 Copper', 'Platinum Ingot'], customSuggestions['currency'])}
                        />
                    </>
                )}
                <SmartSelect label="Connected to Items" ids={entity.pairedItems || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItems: ids })} onCreate={onCreateNew} />
                <FormInput label="Exchange rates to other Currencies" value={entity.priceCurrencies || ''} onChange={(v: string) => onUpdate({ ...entity, priceCurrencies: v })} />
                <FormInput label="Made from Resources/Materials" value={entity.madeFromResources || ''} onChange={(v: string) => onUpdate({ ...entity, madeFromResources: v })} />
            </EditorGroup>
            {show('traits') && (
                <EditorGroup title="Traits & Minting" icon={Sparkles}>
                    <div className="col-span-12">
                        <TraitListEditor
                            label="Defining Features / Minting Traits"
                            value={entity.traits || ''}
                            onChange={val => onUpdate({ ...entity, traits: val })}
                            placeholder="Add physical or minting trait..."
                            suggestionCategory="currency"
                            suggestions={mergeSuggestions(['Stamped Royal Seal', 'Magical Watermark', 'Square Hole', 'Gold Alloy', 'Paper Note'], customSuggestions['currency'])}
                        />
                    </div>
                </EditorGroup>
            )}
            <EditorGroup title="Connections" icon={Globe}>
                <SmartSelect label="Used in Locations" ids={entity.pairedLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedLocations: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Details" icon={Scroll}>
                <SmartSelect label="Used by Races" ids={entity.usedByRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, usedByRaces: ids })} onCreate={onCreateNew} />
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Secrets / Spoilers / DM Notes</label>
                    <MarkdownEditor
                        value={entity.spoilerNotes || ''}
                        onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="Counterfeiting rings, hidden backing reserves..."
                    />
                </div>
            </EditorGroup>
            <EditorGroup title="Governance" icon={Anchor}>
                <SmartSelect label="Used by Ideologies/Political groups" ids={entity.usedInPoliticalGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, usedInPoliticalGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Used by Organizations/Other groups" ids={entity.usedInOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, usedInOtherGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>
        </>
    );
};
