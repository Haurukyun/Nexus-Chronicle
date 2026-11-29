import React from 'react';
import { Resource, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { TraitListEditor } from '../TraitListEditor';
import { useTheme } from '../../../theme';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';
import { Anchor, Gem, Globe, Info, Scroll, Sparkles, Tent, Zap } from 'lucide-react';

interface Props {
    entity: Resource;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Resource>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

export const ResourceSpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'resource', key);

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${
        isRoyal ? 'text-[#451a03] font-serif font-bold' : 'text-slate-500 font-black opacity-75'
    }`;

    return (
        <>
            <EditorGroup title="Traits & Physical Properties" icon={Sparkles}>
                {show('features') && (
                    <div className="col-span-12">
                        <TraitListEditor
                            label="Physical Properties & Features"
                            value={entity.features || ''}
                            onChange={val => onUpdate({ ...entity, features: val })}
                            placeholder="Add physical or arcane property..."
                            suggestionCategory="resource"
                            suggestions={mergeSuggestions(['Mana Conductive', 'Flammable', 'Self-Healing', 'Corrosion Resistant', 'Bioluminescent', 'Volatile'], customSuggestions['resource'])}
                        />
                    </div>
                )}
                <FormInput label="Density" value={entity.density || ''} onChange={(v: string) => onUpdate({ ...entity, density: v })} />
                <FormInput label="Hardness" value={entity.hardness || ''} onChange={(v: string) => onUpdate({ ...entity, hardness: v })} />
                <FormInput label="Rarity" value={entity.rarity || ''} onChange={(v: string) => onUpdate({ ...entity, rarity: v })} />
                {show('harvestMethod') && (
                    <>
                        <FormInput label="Harvest / Extraction Method" value={entity.harvestMethod || ''} placeholder="Deep mining, alchemy, beast-hunting, ritual..." onChange={(v: string) => onUpdate({ ...entity, harvestMethod: v })} gridSpan={6} />
                        <FormInput label="Refinement Process" value={entity.refinementProcess || ''} placeholder="Smelting, distilling, arcane curing..." onChange={(v: string) => onUpdate({ ...entity, refinementProcess: v })} gridSpan={6} />
                        <FormInput label="Volatility / Shelf Life" value={entity.volatilityOrShelfLife || ''} placeholder="Stable, explosive on impact, spoils in 3 days..." onChange={(v: string) => onUpdate({ ...entity, volatilityOrShelfLife: v })} gridSpan={6} />
                        <FormInput label="Substitutes / Equivalents" value={entity.substitutes || ''} placeholder="Synthetic alternatives or lesser materials..." onChange={(v: string) => onUpdate({ ...entity, substitutes: v })} gridSpan={6} />
                    </>
                )}
            </EditorGroup>
            <EditorGroup title="Possessions" icon={Gem}>
                <FormInput label="Price in Currencies" value={entity.priceCurrencies || ''} onChange={(v: string) => onUpdate({ ...entity, priceCurrencies: v })} />
                <SmartSelect label="Related Resources/Materials" ids={entity.relatedResources || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, relatedResources: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Made into Resources/Materials" ids={entity.madeIntoResources || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, madeIntoResources: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Created from Resources/Materials" ids={entity.madeFromResources || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, madeFromResources: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Resource/Material used to make Items" ids={entity.pairedItemMade || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItemMade: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Resource/Material produced by Items" ids={entity.pairedItemProduced || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItemProduced: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Used by Species/Races/Flora/Fauna" ids={entity.pairedUsedResourcesRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedUsedResourcesRaces: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Basic" icon={Info}>
                <FormInput label="Found in biomes" value={entity.biomeType || ''} onChange={(v: string) => onUpdate({ ...entity, biomeType: v })} />
                <FormInput label="Resources/Materials type" value={entity.resourceType || ''} onChange={(v: string) => onUpdate({ ...entity, resourceType: v })} />
                <SmartSelect label="Connected to Myths/Legends/Stories" ids={entity.pairedMyths || []} type="myth" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedMyths: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Stats" icon={Zap}>
                {show('statsList') && (
                    <FormInput label="Other material physical properties" value={entity.otherStats || ''} onChange={(v: string) => onUpdate({ ...entity, otherStats: v })} />
                )}
                <SmartSelect label="Required by Skills/Spells/Other" ids={entity.pairedResourcesRequire || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedResourcesRequire: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Created by Skills/Spells/Other" ids={entity.pairedResourcesCreate || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedResourcesCreate: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Connections" icon={Globe}>
                <SmartSelect label="Found in Locations" ids={entity.connectedLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedLocations: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Produced from Species/Races/Flora/Fauna" ids={entity.pairedProducedFromRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedProducedFromRaces: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Characters" ids={entity.pairedCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Species/Races/Flora/Fauna" ids={entity.pairedConnectedRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedRaces: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Causing Boons" ids={entity.pairedConditionsPositive || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsPositive: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Causing Afflictions" ids={entity.pairedConditionsNegative || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsNegative: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Causing Other conditions" ids={entity.pairedConditionsOther || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsOther: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Organizations/Other groups" ids={entity.pairedConnectedOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedOtherGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Traditions" icon={Tent}>
                <SmartSelect label="Connected to Cultures/Art" ids={entity.relatedCultures || []} type="culture" all={allEntities} onChange={(ids) => onUpdate({ ...entity, relatedCultures: ids })} onCreate={onCreateNew} />
                {show('traditions') && (
                    <div className="col-span-12 space-y-1.5">
                        <label className={labelClass}>Traditions & Uses</label>
                        <MarkdownEditor
                            value={entity.traditions || ''}
                            onChange={v => onUpdate({ ...entity, traditions: v })}
                            allEntities={allEntities}
                            minHeight="h-36"
                            placeholder="Harvesting rituals, crafting folklore, or cultural significance..."
                        />
                    </div>
                )}
            </EditorGroup>
            <EditorGroup title="Details" icon={Scroll}>
                <SmartSelect label="Used by Occupations/Classes" ids={entity.usedProfessions || []} type="occupation" all={allEntities} onChange={(ids) => onUpdate({ ...entity, usedProfessions: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Produced by Occupations/Classes" ids={entity.producedProfessions || []} type="occupation" all={allEntities} onChange={(ids) => onUpdate({ ...entity, producedProfessions: ids })} onCreate={onCreateNew} />
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Secrets / Spoilers / DM Notes</label>
                    <MarkdownEditor
                        value={entity.spoilerNotes || ''}
                        onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="Hidden deposits, side-effects, or smuggling lore..."
                    />
                </div>
            </EditorGroup>
            <EditorGroup title="Governance" icon={Anchor}>
                <SmartSelect label="Connected to Ideologies/Political groups" ids={entity.pairedConnectedPoliticalGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedPoliticalGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Teachings/Religious groups" ids={entity.pairedConnectedReligiousGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedReligiousGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Schools of Magic/Magical groups" ids={entity.pairedConnectedMagicGroups || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedMagicGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Sciences/Technological groups" ids={entity.pairedConnectedTechGroups || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedTechGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>
        </>
    );
};
