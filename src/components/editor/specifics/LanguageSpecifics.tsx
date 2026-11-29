import React from 'react';
import { Language, WorldEntity, EntityType } from '../../../types';
import { FormInput, SmartSelect, MarkdownEditor } from '../../ui';
import { EditorGroup } from '../EditorGroup';
import { TraitListEditor } from '../TraitListEditor';
import { useTheme } from '../../../theme';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';
import { Anchor, Globe, Info, Scroll } from 'lucide-react';

interface Props {
    entity: Language;
    allEntities: WorldEntity[];
    onUpdate: (data: Partial<Language>) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

export const LanguageSpecifics: React.FC<Props> = ({ entity, allEntities, onUpdate, onCreateNew }) => {
    const { themeId } = useTheme();
    const isRoyal = themeId === 'royal-codex';
    const world = useWorldStore(state => state.world);
    const customSuggestions = world.customSuggestions || {};
    const show = (key: string) => isFieldVisible(world, 'language', key);

    const labelClass = `text-[10px] uppercase tracking-widest pl-1 mb-1 block ${
        isRoyal ? 'text-[#451a03] font-serif font-bold' : 'text-slate-500 font-black opacity-75'
    }`;

    return (
        <>
            <EditorGroup title="Basic" icon={Info}>
                {show('writingSystem') && (
                    <>
                        <FormInput label="Writing System" value={entity.writingSystem || ''} options={['Alphabet', 'Syllabary', 'Logographic', 'Runic', 'Pictographic', 'Telepathic']} onChange={(v: string) => onUpdate({ ...entity, writingSystem: v })} gridSpan={6} />
                        <FormInput label="Language Status" value={entity.languageStatus || ''} options={['Living', 'Liturgical', 'Secret', 'Dead']} onChange={(v: string) => onUpdate({ ...entity, languageStatus: v })} gridSpan={6} />
                        <FormInput label="Phonology & Cadence" value={entity.phonologyNotes || ''} placeholder="Guttural consonants, melodic tones, clicks..." onChange={(v: string) => onUpdate({ ...entity, phonologyNotes: v })} gridSpan={6} />
                        <FormInput label="Dialects & Variants" value={entity.dialects || ''} placeholder="High Court, Street Cant, Northern..." onChange={(v: string) => onUpdate({ ...entity, dialects: v })} gridSpan={6} />
                        <TraitListEditor
                            label="Sample Phrases & Lexicon"
                            value={entity.samplePhrases || ''}
                            onChange={val => onUpdate({ ...entity, samplePhrases: val })}
                            placeholder="Add phrase (e.g. Valar Morghulis — All men must die)..."
                            gridSpan={12}
                            suggestionCategory="language"
                            suggestions={mergeSuggestions(['Greeting', 'Farewell', 'Oath', 'Battle Cry', 'Proverb'], customSuggestions['language'])}
                        />
                    </>
                )}
                {show('languageFamily') && (
                    <SmartSelect label="Language family" ids={entity.languageFamily || []} type="language" all={allEntities} onChange={(ids) => onUpdate({ ...entity, languageFamily: ids })} onCreate={onCreateNew} />
                )}
                <FormInput label="Estimated speaker count" value={entity.speakerCount || ''} onChange={(v: string) => onUpdate({ ...entity, speakerCount: v })} />
                <SmartSelect label="Predecessor Languages" ids={entity.predecessorLanguages || []} type="language" all={allEntities} onChange={(ids) => onUpdate({ ...entity, predecessorLanguages: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Evolved into Languages" ids={entity.followingLanguages || []} type="language" all={allEntities} onChange={(ids) => onUpdate({ ...entity, followingLanguages: ids })} onCreate={onCreateNew} />
                {show('traditions') && (
                    <div className="col-span-12 space-y-1.5">
                        <label className={labelClass}>Traditions & Script Lore</label>
                        <MarkdownEditor
                            value={entity.traditions || ''}
                            onChange={v => onUpdate({ ...entity, traditions: v })}
                            allEntities={allEntities}
                            minHeight="h-36"
                            placeholder="Script traditions, honorifics, taboos, or liturgical usage..."
                        />
                    </div>
                )}
            </EditorGroup>
            <EditorGroup title="Secrets & Spoiling Lore" icon={Scroll}>
                <div className="col-span-12 space-y-1.5">
                    <label className={labelClass}>Secrets / Spoilers / DM Notes</label>
                    <MarkdownEditor
                        value={entity.spoilerNotes || ''}
                        onChange={v => onUpdate({ ...entity, spoilerNotes: v })}
                        allEntities={allEntities}
                        minHeight="h-36"
                        placeholder="Cipher keys, forbidden dialects, or hidden meanings..."
                    />
                </div>
            </EditorGroup>
            <EditorGroup title="Connections" icon={Globe}>
                <SmartSelect label="Connected to Lore notes/Other notes" ids={entity.pairedConnectedNotes || []} type="note" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedNotes: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Spoken by Occupations/Classes" ids={entity.pairedConnectedProfessions || []} type="occupation" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedConnectedProfessions: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Characters" ids={entity.pairedCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedCharacter: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Locations" ids={entity.pairedLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...entity, pairedLocations: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Connected to Species/Races/Flora/Fauna" ids={entity.usedByRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...entity, usedByRaces: ids })} onCreate={onCreateNew} />
            </EditorGroup>
            <EditorGroup title="Governance" icon={Anchor}>
                <SmartSelect label="Spoken in Ideologies/Political groups" ids={entity.usedInPoliticalGroups || []} type="political" all={allEntities} onChange={(ids) => onUpdate({ ...entity, usedInPoliticalGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Used by Organizations/Other groups" ids={entity.usedInOtherGroups || []} type="organization" all={allEntities} onChange={(ids) => onUpdate({ ...entity, usedInOtherGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Spoken in Teachings/Religious groups" ids={entity.usedInReligiousGroups || []} type="religious" all={allEntities} onChange={(ids) => onUpdate({ ...entity, usedInReligiousGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Spoken in Magical groups" ids={entity.usedInMagicalGroups || []} type="magic" all={allEntities} onChange={(ids) => onUpdate({ ...entity, usedInMagicalGroups: ids })} onCreate={onCreateNew} />
                <SmartSelect label="Spoken in Science/Technology groups" ids={entity.usedInTechGroups || []} type="tech" all={allEntities} onChange={(ids) => onUpdate({ ...entity, usedInTechGroups: ids })} onCreate={onCreateNew} />
            </EditorGroup>
        </>
    );
};
