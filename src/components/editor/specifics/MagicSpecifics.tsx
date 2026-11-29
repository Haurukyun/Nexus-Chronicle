import React from 'react';
import { Magic, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { TraitListEditor } from '../TraitListEditor';
import { useTheme } from '../../../theme';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';
import { Anchor, Gem, Globe, Scroll, Sparkles, Tent, Zap } from 'lucide-react';

interface Props {
    entity: Magic;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Magic>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

export const MagicSpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { themeId } = useTheme();
    const world = useWorldStore(state => state.world);
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'magic', key);
    const isRoyal = themeId === 'royal-codex';

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${
        isRoyal ? 'text-[#451a03] font-serif font-bold' : 'text-slate-500 font-black opacity-75'
    }`;

    return (
        <>
            <EditorGroup title="Magic System & Arcane Mechanics" icon={Sparkles}>
                {show('magicSource') && (
                    <>
                        <FormInput label="Magic Source" value={entity.magicSource || ''} options={['Innate Mana', 'Bloodline / Genetic', 'Elemental', 'Divine / Pact', 'Artifact', 'Sacrificial', 'Psionic']} onChange={(v: string) => onUpdate({ ...entity, magicSource: v })} gridSpan={6} />
                        <FormInput label="Casting Medium / Focus" value={entity.castingMedium || ''} placeholder="Wand, staff, ring, incantation, runes, hand signs..." onChange={(v: string) => onUpdate({ ...entity, castingMedium: v })} gridSpan={6} />
                    </>
                )}
                <FormInput label="Type" value={entity.typeMagic || ''} onChange={(v: string) => onUpdate({ ...entity, typeMagic: v })} gridSpan={6} />
                <FormInput label="General Schools of Magic" value={entity.formMagic || ''} onChange={(v: string) => onUpdate({ ...entity, formMagic: v })} gridSpan={6} />
                <FormInput label="Date of origin / creation" value={entity.creationTime || ''} onChange={(v: string) => onUpdate({ ...entity, creationTime: v })} gridSpan={6} />
                <FormInput label="Date of end / loss" value={entity.endTIme || ''} onChange={(v: string) => onUpdate({ ...entity, endTIme: v })} gridSpan={6} />

                {show('coreLawsAndRules') && (
                    <>
                        <TraitListEditor
                            label="Core Laws & Rules"
                            value={entity.coreLawsAndRules || ''}
                            onChange={(v) => onUpdate({ ...entity, coreLawsAndRules: v })}
                            suggestions={mergeSuggestions(['Conservation of Mana', 'Verbal Incantation Required', 'Line of Sight Only', 'Cannot Resurrect the Dead', 'Bloodline Exclusive'], customSuggestions['magic'])}
                            placeholder="Add a rule, law, or hard limit..."
                            gridSpan={4}
                            suggestionCategory="magic"
                        />
                        <TraitListEditor
                            label="Costs & Backlash"
                            value={entity.costsAndBacklash || ''}
                            onChange={(v) => onUpdate({ ...entity, costsAndBacklash: v })}
                            suggestions={mergeSuggestions(['Mana Exhaustion', 'Physical Aging', 'Wicked Phase Stress', 'Self-Detonation Risk', 'Sanity Erosion', 'Material Reagent Consumed'], customSuggestions['magic'])}
                            placeholder="Add a casting cost or backlash risk..."
                            gridSpan={4}
                            suggestionCategory="magic"
                        />
                        <TraitListEditor
                            label="Signature Techniques"
                            value={entity.signatureTechniques || ''}
                            onChange={(v) => onUpdate({ ...entity, signatureTechniques: v })}
                            suggestions={mergeSuggestions(['Barrier Ward', 'Elemental Invocation', 'Familiar Summoning', 'Telekinetic Crush', 'Illusion Weaving', 'Healing Surge'], customSuggestions['magic'])}
                            placeholder="Add iconic spell or application..."
                            gridSpan={4}
                            suggestionCategory="magic"
                        />
                    </>
                )}

                <SmartSelect label="Magic/Spell Users" ids={entity.pairedCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedCharacter: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Related Spells / Abilities" ids={entity.pairedSpells || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSpells: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Common Languages" ids={entity.localLanguages || []} type="language" all={allEntities} onChange={(ids) => onUpdate({ ...entity, localLanguages: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Connected to Myths, legends and stories" ids={entity.pairedConnectedMyths || []} type="myth" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedMyths: ids })} onCreate={onCreateNew} gridSpan={6} />
            </EditorGroup>

            <EditorGroup title="Circle / Order Governance (Optional)" icon={Anchor}>
                <details className="col-span-12 group">
                    <summary className="cursor-pointer select-none text-xs font-bold uppercase tracking-wider opacity-75 hover:opacity-100 py-1">
                        Expand Order Hierarchy, Headquarters &amp; Faction Links
                    </summary>
                    <div className="grid grid-cols-12 gap-4 pt-4">
                        <FormInput label="Leading Figures (legacy)" value={entity.leaders || ''} onChange={(v: string) => onUpdate({ ...entity, leaders: v })} gridSpan={4} />
                        <FormInput label="Name for members/followers" value={entity.followerName || ''} onChange={(v: string) => onUpdate({ ...entity, followerName: v })} gridSpan={4} />
                        <FormInput label="Member/User count" value={entity.users || ''} onChange={(v: string) => onUpdate({ ...entity, users: v })} gridSpan={4} />
                        <FormInput label="Follower/Subject count" value={entity.followers || ''} onChange={(v: string) => onUpdate({ ...entity, followers: v })} gridSpan={6} />
                        <SmartSelect label="Leading Figures" ids={entity.leadingCharacters || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, leadingCharacters: ids })} onCreate={onCreateNew} gridSpan={6} />
                        <SmartSelect label="Headquarters" ids={entity.headquarters || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, headquarters: ids })} onCreate={onCreateNew} gridSpan={6} />
                        <SmartSelect label="Ruled/Influenced Locations" ids={entity.governLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, governLocations: ids })} onCreate={onCreateNew} gridSpan={6} />
                        <SmartSelect label="Succeeding Schools of Magic/Magical groups" ids={entity.succedingMagicGroup || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, succedingMagicGroup: ids })} onCreate={onCreateNew} gridSpan={6} />
                        <SmartSelect label="Preceding Schools of Magic/Magical groups" ids={entity.preceedingMagicGroup || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, preceedingMagicGroup: ids })} onCreate={onCreateNew} gridSpan={6} />
                        <SmartSelect label="Connected Teachings/Religious groups" ids={entity.pairedConnectedReligiousGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedReligiousGroups: ids })} onCreate={onCreateNew} gridSpan={4} />
                        <SmartSelect label="Allied Teachings/Religious groups" ids={entity.pairedAllyReligiousGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyReligiousGroups: ids })} onCreate={onCreateNew} gridSpan={4} />
                        <SmartSelect label="Enemy Teachings/Religious groups" ids={entity.pairedEnemyReligiousGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyReligiousGroups: ids })} onCreate={onCreateNew} gridSpan={4} />
                        <SmartSelect label="Connected Schools of Magic/Magical groups" ids={entity.pairedConnectedMagicalGroups || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedMagicalGroups: ids })} onCreate={onCreateNew} gridSpan={4} />
                        <SmartSelect label="Allied Schools of Magic/Magical groups" ids={entity.pairedAllyMagicalGroups || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyMagicalGroups: ids })} onCreate={onCreateNew} gridSpan={4} />
                        <SmartSelect label="Enemy Schools of Magic/Magical groups" ids={entity.pairedEnemyMagicalGroups || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyMagicalGroups: ids })} onCreate={onCreateNew} gridSpan={4} />
                        <SmartSelect label="Connected Sciences/Technological groups" ids={entity.pairedConnectedTechGroups || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedTechGroups: ids })} onCreate={onCreateNew} gridSpan={4} />
                        <SmartSelect label="Allied Sciences/Technological groups" ids={entity.pairedAllyTechGroups || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyTechGroups: ids })} onCreate={onCreateNew} gridSpan={4} />
                        <SmartSelect label="Enemy Sciences/Technological groups" ids={entity.pairedEnemyTechGroups || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyTechGroups: ids })} onCreate={onCreateNew} gridSpan={4} />
                    </div>
                </details>
            </EditorGroup>
            <EditorGroup title="Possessions" icon={Gem}>
                <SmartSelect label="Important items" ids={entity.pairedItems || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedItems: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Important Resources/Materials" ids={entity.pairedConnectedResources || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedResources: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Items" ids={entity.pairedConnectedItems || []} type="item" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedItems: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Connections" icon={Globe}>
                <SmartSelect label="Connected to Afflictions/Boons/Conditions" ids={entity.pairedConditions || []} type="condition" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConditions: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Common Species/Races/Flora/Fauna" ids={entity.connectedRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedRaces: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Locations" ids={entity.connectedLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedLocations: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Events" ids={entity.connectedEvents || []} type="event" all={allEntities} onChange={(ids) => onUpdate({ ...entity, connectedEvents: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Characters" ids={entity.pairedConnectionCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectionCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Prominent Members" ids={entity.pairedBelongingCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedBelongingCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Prominent Allies" ids={entity.pairedAllyCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Prominent Enemies" ids={entity.pairedEnemyCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Political groups" ids={entity.pairedConnectedPolGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedPolGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Allied Political groups" ids={entity.pairedAllyPolGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyPolGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Enemy Political groups" ids={entity.pairedEnemyPolGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyPolGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected Organizations/Other groups" ids={entity.pairedConnectedOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedOtherGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Allied Organizations/Other groups" ids={entity.pairedAllyOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedAllyOtherGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Enemy Organizations/Other groups" ids={entity.pairedEnemyOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedEnemyOtherGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Occupations/Classes" ids={entity.pairedConnectedProfessions || []} type="occupation" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedProfessions: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Details" icon={Scroll}>
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Secrets / Spoilers / DM Notes</label>
                    <MarkdownEditor
                        value={entity.spoilerNotes || ''}
                        onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="Forbidden incantations, hidden costs, or arcane secrets..."
                    />
                </div>
            </EditorGroup>
            <EditorGroup title="Stats" icon={Zap}>
                <SmartSelect label="Connected to Skills/Spells/Other" ids={entity.pairedSkills || []} type="ability" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedSkills: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Traditions" icon={Tent}>
                {show('traditions') && (
                    <div className="col-span-12 space-y-1.5">
                        <label className={labelClass}>Traditions &amp; Teachings</label>
                        <MarkdownEditor
                            value={entity.traditions || ''}
                            onChange={v => onUpdate({ ...entity, traditions: v })}
                            allEntities={allEntities}
                            minHeight="h-36"
                            placeholder="Initiation rites, casting customs, and arcane traditions..."
                        />
                    </div>
                )}
                <SmartSelect label="Connected to Cultures/Art" ids={entity.pairedConnectedCultures || []} type="culture" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedCultures: ids })} onCreate={onCreateNew} />
            </EditorGroup>
        </>
    );
};
