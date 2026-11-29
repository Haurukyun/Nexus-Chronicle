import React from 'react';
import { Species, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { TraitListEditor } from '../TraitListEditor';
import { useTheme } from '../../../theme';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';
import { Anchor, Gem, Globe, Info, Scroll, Sparkles, Tent, Zap } from 'lucide-react';

interface Props {
    entity: Species;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Species>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

export const SpeciesSpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'species', key);

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${isRoyal ? 'text-[#451a03] font-serif font-bold' : 'text-slate-500 font-black opacity-75'
        }`;

    return (
        <>
            <EditorGroup title="Connections" icon={Globe}>
                <SmartSelect label="Related Species/Races/Flora/Fauna" ids={entity.relatedRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, relatedRaces: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Characters of Species/Races/Flora/Fauna" ids={entity.pairedCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Inhabited Locations" ids={entity.pairedConnectedPlaces || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedPlaces: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affected by Boons" ids={entity.pairedConditionsPositive || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsPositive: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affected by Afflictions" ids={entity.pairedConditionsNegative || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsNegative: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Affected by Other conditions" ids={entity.pairedConditionsOther || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditionsOther: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to important Events" ids={entity.connectedEvents || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedEvents: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            <EditorGroup title="Details & Evolution" icon={Scroll}>
                {show('dietAndMetabolism') && (
                    <>
                        <FormInput label="Diet & Metabolism" value={entity.dietAndMetabolism || ''} placeholder="Herbivore, Carnivore, Omnivore, Mana-feeding..." onChange={(v: string) => onUpdate({ ...entity, dietAndMetabolism: v })} gridSpan={4} />
                        <FormInput label="Habitat & Biomes" value={entity.habitatAndBiomes || ''} placeholder="Subterranean, Temperate Forest, Volcanic, Planar..." onChange={(v: string) => onUpdate({ ...entity, habitatAndBiomes: v })} gridSpan={4} />
                        <FormInput label="Social Structure" value={entity.socialStructure || ''} options={['Solitary', 'Pair-bonded', 'Pack / Herd', 'Clan / Tribe', 'Hive / Swarm', 'Caste Society', 'Cosmopolitan']} onChange={(v: string) => onUpdate({ ...entity, socialStructure: v })} gridSpan={4} />
                        <FormInput label="Life Cycle & Maturity" value={entity.lifeCycle || ''} placeholder="Metamorphosis, molting, maturity age, lifespan..." onChange={(v: string) => onUpdate({ ...entity, lifeCycle: v })} gridSpan={4} />
                        <FormInput label="Sensory Capabilities" value={entity.sensoryCapabilities || ''} placeholder="Darkvision, tremorsense, mana-sight, echolocation..." onChange={(v: string) => onUpdate({ ...entity, sensoryCapabilities: v })} gridSpan={4} />
                        <FormInput label="Immunities & Resistances" value={entity.immunitiesAndResistances || ''} placeholder="Fire resistance, poison immunity, cold vulnerability..." onChange={(v: string) => onUpdate({ ...entity, immunitiesAndResistances: v })} gridSpan={4} />
                    </>
                )}
                <SmartSelect label="Evolved into Species/Races/Flora/Fauna" ids={entity.evolvedIntoRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, evolvedIntoRaces: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Evolved from Species/Races/Flora/Fauna" ids={entity.evolvedFromRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, evolvedFromRaces: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Common Occupations/Classes" ids={entity.commonProfessions || []} type="occupation" all={allEntities} onChange={(ids) => onUpdate({ ...entity, commonProfessions: ids })} onCreate={onCreateNew} />
                <FormInput label="Common given names" value={entity.commonNames || ''} onChange={(v: string) => onUpdate({ ...entity, commonNames: v })} />
                {show('strengths') && (
                    <div className="col-span-12 md:col-span-6">
                        <TraitListEditor
                            label="Strengths & Advantages"
                            value={entity.strengths || ''}
                            onChange={val => onUpdate({ ...entity, strengths: val })}
                            placeholder="Add strength (e.g. Darkvision)..."
                            suggestionCategory="species"
                            suggestions={mergeSuggestions(['Darkvision', 'Natural Armor', 'Flight', 'Magic Affinity', 'High Regeneration', 'Telepathy'], customSuggestions['species'])}
                        />
                    </div>
                )}
                {show('weaknesses') && (
                    <div className="col-span-12 md:col-span-6">
                        <TraitListEditor
                            label="Weaknesses & Vulnerabilities"
                            value={entity.weaknesses || ''}
                            onChange={val => onUpdate({ ...entity, weaknesses: val })}
                            placeholder="Add weakness (e.g. Sunlight Sensitivity)..."
                            suggestionCategory="species"
                            suggestions={mergeSuggestions(['Sunlight Sensitivity', 'Cold-Blooded', 'Silver Vulnerability', 'Short Lifespan', 'Iron Allergy'], customSuggestions['species'])}
                        />
                    </div>
                )}
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Secrets / Spoilers / DM Notes</label>
                    <MarkdownEditor
                        value={entity.spoilerNotes || ''}
                        onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="Hidden evolutionary origins, secret weaknesses..."
                    />
                </div>
            </EditorGroup>

            <EditorGroup title="Basic" icon={Info}>
                <FormInput label="Estimated population" value={entity.memberCount || ''} onChange={(v: string) => onUpdate({ ...entity, memberCount: v })} />
                <FormInput label="Average lifespan" value={entity.age || ''} onChange={(v: string) => onUpdate({ ...entity, age: v })} />
                <FormInput label="Average adulthood" value={entity.ageAdult || ''} onChange={(v: string) => onUpdate({ ...entity, ageAdult: v })} />
                <FormInput label="Oldest known" value={entity.ageOldest || ''} onChange={(v: string) => onUpdate({ ...entity, ageOldest: v })} />
                <FormInput label="Average size" value={entity.height || ''} onChange={(v: string) => onUpdate({ ...entity, height: v })} />
                <FormInput label="Average weight" value={entity.weight || ''} onChange={(v: string) => onUpdate({ ...entity, weight: v })} />
                <FormInput label="Type of being" value={entity.beingType || ''} onChange={(v: string) => onUpdate({ ...entity, beingType: v })} />
                <SmartSelect label="Commonly spoken Languages" ids={entity.localLanguages || []} type="language" all={allEntities} onChange={(ids) => onUpdate({ ...entity, localLanguages: ids })} onCreate={onCreateNew} />
                <FormInput label="Common Family/Clan names" value={entity.commonFamilyNames || ''} onChange={(v: string) => onUpdate({ ...entity, commonFamilyNames: v })} />
                <SmartSelect label="Connected to Myths, legends and stories" ids={entity.pairedConnectedMyths || []} type="myth" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedMyths: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            <EditorGroup title="Traits" icon={Sparkles}>
                <FormInput label="Level of sapience" value={entity.sentience || ''} onChange={(v: string) => onUpdate({ ...entity, sentience: v })} />
                {show('traits') && (
                    <div className="col-span-12">
                        <TraitListEditor
                            label="Defining Features & Traits"
                            value={entity.traits || ''}
                            onChange={val => onUpdate({ ...entity, traits: val })}
                            placeholder="Add biological or cultural trait..."
                            suggestionCategory="species"
                            suggestions={mergeSuggestions(['Horns', 'Wings', 'Tail', 'Bioluminescence', 'Amphibious', 'Claws', 'Sharp Fangs'], customSuggestions['species'])}
                        />
                    </div>
                )}
            </EditorGroup>

            <EditorGroup title="Traditions" icon={Tent}>
                <SmartSelect label="Connected to Culture/Art" ids={entity.relatedCultures || []} type="culture" all={allEntities} onChange={(ids) => onUpdate({ ...entity, relatedCultures: ids })} onCreate={onCreateNew} />
                {show('traditions') && (
                    <div className="col-span-12 space-y-1.5">
                        <label className={labelClass}>Traditions & Customs</label>
                        <MarkdownEditor
                            value={entity.traditions || ''}
                            onChange={v => onUpdate({ ...entity, traditions: v })}
                            allEntities={allEntities}
                            minHeight="h-36"
                            placeholder="Cultural rituals, coming-of-age rites, social customs..."
                        />
                    </div>
                )}
            </EditorGroup>

            <EditorGroup title="Possessions" icon={Gem}>
                <SmartSelect label="Commonly used Currencies" ids={entity.localCurrencies || []} type="currency" all={allEntities} onChange={(ids) => onUpdate({ ...entity, localCurrencies: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Resources/Materials produced from the Species" ids={entity.pairedProducedFromResources || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedProducedFromResources: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Resources/Materials used by Species" ids={entity.pairedUsedResourcesResources || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedUsedResourcesResources: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Items" ids={entity.pairedConnectedItems || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedItems: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Resources/Materials" ids={entity.pairedConnectedResources || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedResources: ids })} onCreate={onCreateNew} />
            </EditorGroup>

            <EditorGroup title="Stats" icon={Zap}>
                <SmartSelect label="Common Skills/Spells/Other" ids={entity.pairedSkills || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkills: ids })} onCreate={onCreateNew} />
                {show('statsList') && (
                    <FormInput label="Stats/Attributes" value={entity.statsList || ''} onChange={(v: string) => onUpdate({ ...entity, statsList: v })} />
                )}
            </EditorGroup>

            <EditorGroup title="Governance" icon={Anchor}>
                <SmartSelect label="Common in Ideologies/Political groups" ids={entity.commonInPoliticalGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, commonInPoliticalGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Common in Organizations/Other groups" ids={entity.commonInOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, commonInOtherGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Common in Teachings/Religious groups" ids={entity.commonInReligiousGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, commonInReligiousGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Common in Magical groups" ids={entity.commonInMagicGroups || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, commonInMagicGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Common in Scientific/Technological groups" ids={entity.commonInTechGroups || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, commonInTechGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>
        </>
    );
};
