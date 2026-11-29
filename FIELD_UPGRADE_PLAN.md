# Nexus Chronicle — Comprehensive Field & Sheet Upgrade Plan

> **Scope:** Full audit of all **21 entity schemas** (`src/types.ts`), **20 editor specifics** (`src/components/editor/specifics/`), and **20 viewer specifics** (`src/components/viewer/specifics/`).
> **Goal:** Transform every entity type from raw Fantasia Archive link-dumps into rich, expressive, genre-flexible worldbuilding sheets with zero empty-card clutter, structured lists, and consistent multi-theme viewers.

---

## 🔍 Audit Findings: Why Everything Currently Feels Lacking

| Finding | Scope | Impact |
|---|---|---|
| **Empty-card spam in Viewers** | **17 / 20 viewers** lack `shouldHideEmptyFields` / empty-card guards (`rawCardBase: 6–7` per viewer) | Cards like *Vital Records*, *Governance*, *Traditions & Customs* render as empty boxes with blank headers |
| **Raw `<textarea>` instead of structured editors** | **19 / 20 editors** still use plain `<textarea>` (`52` raw textareas total) | No bullet chips, no annotations, no `[[Wikilinks]]`, no quick-pick suggestions |
| **Link overload vs. actual content** | `13–39` `<SmartSelect>` pickers per editor vs. `0–8` content fields | Forms feel like giant relationship spreadsheets instead of creative character/location/tech sheets |
| **Field Visibility only wired in 1 editor** | Only `CharacterSpecifics.tsx` uses `isFieldVisible` (`1 / 20` editors) | Users cannot hide unwanted fields on Locations, Tech, Magic, Factions, etc. |
| **Viewer copy-paste typos** | `Condition`, `Item`, `Occupation`, `Resource` viewers | Literally display `"Traditions & customs connected to the item"` on non-item entities |
| **Duplicate / overlapping description sections** | `BaseEntity.description` + entity-level `description` | `Description & History` appears both in the top Overview and again inside a `Connections` card |
| **Quick-Jump Nav Rail incomplete** | `EntityViewer.tsx` only indexes 7 of 21 entity types | `Species`, `Culture`, `Magic`, `Tech`, `Occupation`, `Condition`, `Resource`, `Language`, `Currency`, `Event`, `Myth`, `Note` fall back to a single `Vitals` anchor |

---

## 🏗️ Phased Execution Plan

### Phase 1 — Universal Viewer & Editor Foundations (High Impact, Cross-Cutting)
*Fixes the structural issues affecting all 20 specifics editors & viewers at once.*

1. **Eliminate Empty Viewer Cards & Copy-Paste Typos**
   - Wrap every `t.card.base` / `ViewerSectionCard` across all **17 remaining viewers** with empty-state checks (`hasAnyLinks || hasAnyFields`) so unpopulated cards never render blank boxes.
   - Wire `isFieldVisible(world, type, key)` and `shouldHideEmptyFields(world, entity)` across all 20 editors and 20 viewers (currently only `Character` has this).
   - Fix remaining `"Traditions & customs connected to the item"` typos in `ConditionSpecificsViewer`, `ItemSpecificsViewer`, and `ResourceSpecificsViewer` (already fixed in `OccupationSpecificsViewer`).
   - Remove redundant `Description & History` `FieldRow` inside `Connections` cards where `BaseEntity.description` is already rendered in the top `Overview` (or merge them cleanly).

2. **Upgrade Raw `<textarea>` Fields to `TraitListEditor` or `MarkdownEditor`**
   - Convert list-oriented textareas (`strengths`, `weaknesses`, `traits`, `features`, `unusualFeatures`, `titles`, etc.) to `TraitListEditor` with domain-tailored quick-pick suggestions.
   - Convert prose-oriented textareas (`traditions`, `traditionsAndCustoms`, `spoilerNotes`, `notes`, `meansOfAttaining`, `meansOfRemoving`) to `MarkdownEditor` so `[[Wikilinks]]` and formatting work everywhere.

3. **Unify `EntityViewer` Quick-Jump Navigation Rail**
   - Register section IDs (`section-profile`, `section-traits`, `section-mechanics`, `section-economy`, `section-traditions`, `section-links`) across all 21 entity types in `src/components/viewer/EntityViewer.tsx`.

---

### Phase 2 — Core Worldbuilding Pillars: Character, Location & School/Organization

#### A. Character (`Character` / `CharacterSpecifics` / `CharacterSpecificsViewer`)
**Currently lacking:** Narrative/RP depth, structured ability/inventory lists, status pill, and non-familial relationship types.
- **Add fields to `Character`:**
  - `characterStatus?: string` — Chip selector: `Active / Alive`, `Missing`, `Imprisoned`, `Retired`, `Deceased`, `Unknown`
  - `alignment?: string` — Moral compass / ethos (e.g., `Lawful Good`, `Chaotic Neutral`, or custom)
  - `combatRole?: string` — Archetype / role (e.g., `Vanguard`, `Glass Cannon`, `Support`, `Strategist`, `Non-Combatant`)
  - `motivations?: string` (`TraitListEditor`) — Core goals, desires, and ambitions
  - `flawsAndFears?: string` (`TraitListEditor`) — Weaknesses, phobias, and moral blind spots
  - `mannerisms?: string` (`TraitListEditor`) — Catchphrases, vocal tics, body language
  - `firstAppearance?: string` — Chapter / Session / Arc debut
- **Upgrade existing Character fields:**
  - Convert `knownSkills`, `knownSpells`, `knownMagic`, `knownTech`, `possessedItems`, `possessedCurrencies` from single-line `<FormInput>` boxes into `TraitListEditor`s (supporting `Name` + `Note`, e.g., `Pandoroola: Learned under Bachiko`) and render them as clean lists in `CharacterSpecificsViewer` instead of plain strings.
  - Group the 23 `<SmartSelect>` linkers into collapsible/clean sub-cards so `Characteristics & Stats` isn't cluttered with 8 half-empty inputs.

#### B. Location (`Location` / `LocationSpecifics` / `LocationSpecificsViewer`)
*(Covers cities, dungeons, regions, and institutions/schools like Babyls Demon School)*
**Currently lacking:** Sensory atmosphere, governance/law, economy, sub-locations/rooms, and academy/institution support.
- **Add fields to `Location`:**
  - `atmosphereNotes?: string` (`TraitListEditor`) — Sights, sounds, smells, and mood
  - `governanceAndLaws?: string` (`TraitListEditor`) — Local laws, customs, or school rules
  - `economyAndTrade?: string` (`TraitListEditor`) — Key exports, imports, industries, or tuition/funding
  - `subLocations?: string` (`TraitListEditor`) — Districts, wings, floors, or notable rooms (e.g., `Royal One`, `Magitools Lab`, `Walter Park Towers`)
  - `travelAndAccess?: string` — How to reach it, travel times, entry permits/barriers
  - `threatLevel?: string` — Chip selector: `Safe`, `Guarded`, `Hazardous`, `Deadly`, `Forbidden`
- **Upgrade existing Location fields:**
  - Convert `unusualFeatures` from raw `<textarea>` to `TraitListEditor`.
  - Convert `traditionsAndCustoms` to `MarkdownEditor`.

#### C. Organizations, Schools, Political & Religious Groups (`Organization`, `PoliticalGroup`, `Religion`)
**Currently lacking:** Clear distinction between public face vs. secret agenda, entry requirements, motto/heraldry, and institutional structure (especially for schools/clubs/battlers).
- **Add fields:**
  - `mottoOrCreed?: string` — Official motto, oath, or slogan
  - `entryRequirements?: string` (`TraitListEditor`) — How members join, rank/exam gates, initiation rites
  - `publicVsSecretAgenda?: string` — Public reputation vs. true inner objective
  - `uniformAndSymbols?: string` — Dress code, badges, crest, colors
  - `fundingAndResources?: string` — How the group sustains itself
- **Viewer polish:**
  - Clean up the 7 raw `t.card.base` link boxes in `OrganizationSpecificsViewer`, `PoliticalGroupSpecificsViewer`, and `ReligionSpecificsViewer` so empty link groups are hidden.

---

### Phase 3 — Systems: Tech, Magic, Abilities & Items

#### A. Technology & Science (`Tech` / `TechSpecifics` / `TechSpecificsViewer`)
**Problem:** Currently uses a copy-pasted faction template (`leaders`, `followers`, `headquarters`, `population`) instead of actual **Tech / Invention / Science** fields.
- **Add fields to `Tech`:**
  - `techTier?: string` — Chip selector: `Primitive`, `Medieval`, `Industrial`, `Modern`, `Sci-Fi / Futuristic`, `Arcane-Tech`, `Lost / Mythic`
  - `availability?: string` — Chip selector: `Ubiquitous`, `Common`, `Restricted`, `Military / Elite`, `Prototype`, `Unique`
  - `powerSource?: string` — Fuel, mana crystals, electricity, biological, etc.
  - `capabilities?: string` (`TraitListEditor`) — What it can do / key specifications
  - `limitationsAndFlaws?: string` (`TraitListEditor`) — Failure modes, overheating, vulnerabilities, maintenance costs
  - `inventorOrOrigin?: string` — Creator, manufacturer, or discovery era
- **UI cleanup:** Move faction-style fields (`followers`, `headquarters`, `population`) into an optional collapsible *"Research Group / Manufacturer"* section so standalone inventions (like *Gyphone* or *Aegis Ward Generators*) don't feel forced into a guild template.

#### B. Magic Systems & Circles (`Magic` / `MagicSpecifics` / `MagicSpecificsViewer`)
**Problem:** Also uses the faction template (`leaders`, `followers`, `users`) and lacks actual **Magic System** mechanics.
- **Add fields to `Magic`:**
  - `magicSource?: string` — Chip selector: `Innate Mana`, `Bloodline / Genetic`, `Elemental`, `Divine / Pact`, `Artifact`, `Sacrificial`, `Psionic`
  - `castingMedium?: string` — Wand, staff, ring, incantation, runes, hand signs
  - `coreLawsAndRules?: string` (`TraitListEditor`) — Hard rules, conservation laws, what the magic *can* and *cannot* do
  - `costsAndBacklash?: string` (`TraitListEditor`) — Mana drain, corruption, Wicked Phase stress, self-detonation risk
  - `signatureTechniques?: string` (`TraitListEditor`) — Iconic spells or applications

#### C. Items & Abilities Polish Follow-up
- Add `weightAndSize?: string` and `itemOrigin?: string` (Forged / Grown / Manufactured / Relic) to `Item`.
- Add `manaOrCost?: string` and `damageOrEffectScale?: string` to `Ability`.

---

### Phase 4 — World Fabric: Species, Cultures, Events, Languages, Currencies, Occupations, Conditions, Resources

| Entity Type | Key Fields to Add | Editor Upgrades |
|---|---|---|
| **Species** | `dietAndMetabolism`, `habitatAndBiomes`, `lifeCycle`, `socialStructure`, `sensoryCapabilities`, `immunitiesAndResistances` | Convert `strengths`, `weaknesses`, `traits` to `TraitListEditor`; convert `traditions` to `MarkdownEditor` |
| **Culture** | `valuesAndTaboos` (`TraitListEditor`), `fashionAndAttire`, `cuisineAndFestivals` (`TraitListEditor`), `architectureStyle`, `namingConventions`, `ritesOfPassage` | Convert `traits` & `traditions` to `TraitListEditor` / `MarkdownEditor` |
| **Event** | `eventType` (chip: `Battle`, `Ceremony`, `Festival`, `Disaster`, `Treaty`, `Infiltration`, `Discovery`), `catalyst`, `keyBeats` (`TraitListEditor`), `outcome`, `casualtiesAndImpact` | Convert `description` / `traditions` to structured sections; support Chronos timeline sync |
| **Occupation** | `entryRequirements`, `rankTiers` (`TraitListEditor`), `compensationAndPerks`, `authorityAndJurisdiction`, `dailyDuties` (`TraitListEditor`) | Convert `features` & `pairedUsedSkills` to `TraitListEditor` |
| **Condition** | `severityTier` (chip: `Minor`, `Moderate`, `Severe`, `Lethal`, `Beneficial`, `Transformative`), `symptoms` (`TraitListEditor`), `onsetAndTrigger`, `cureOrCountermeasure` | Fix `"connected to the item"` typo; convert `features` to `TraitListEditor` |
| **Resource** | `harvestMethod`, `refinementProcess`, `volatilityOrShelfLife`, `substitutes` | Fix `"connected to the item"` typo; convert `features` to `TraitListEditor` |
| **Language** | `writingSystem` (chip: `Alphabet`, `Syllabary`, `Logographic`, `Runic`, `Pictographic`, `Telepathic`), `languageStatus` (chip: `Living`, `Liturgical`, `Secret`, `Dead`), `phonologyNotes`, `samplePhrases` (`TraitListEditor`), `dialects` | Add sample lexicon / phrase table |
| **Currency** | `denominations` (`TraitListEditor` e.g. `1 Gold = 100 Silver`), `backingAndValue`, `issuingAuthority`, `counterfeitProtection` | Convert `traits` to `TraitListEditor` |
| **Chapter** | `arcOrAct`, `chapterStatus` (chip: `Outline`, `Draft`, `Revised`, `Final`), `povCharacter`, `timelineDate`, `keyBeats` (`TraitListEditor`) | Convert `content` to `MarkdownEditor` |
| **Note** | `noteCategory` (chip: `World Rule`, `Prophecy`, `Mystery`, `Lore`, `Mechanics`), `canonStatus` (chip: `Canon`, `Rumor`, `Theory`, `Retcon`) | Convert `notes` / `textNote` to `MarkdownEditor` |
| **Myth** | `moralOrTheme`, `historicalTruth`, `symbolism`, `culturalVariants` (`TraitListEditor`) | Convert `traditions` to `MarkdownEditor` |

---

## 🎯 Recommended Implementation Order

1. **Phase 1 (Foundations)** — Fixes empty viewer cards, copy-paste typos, and enables `FieldVisibility` + `Hide Empty Fields` across all 20 types immediately.
2. **Phase 2 (Character + Location + School/Org)** — Upgrades the 3 most frequently opened entity types with rich RP/worldbuilding fields and `TraitListEditor`s.
3. **Phase 3 (Tech + Magic + Item/Ability)** — Replaces the broken faction-template cloning on `Tech` and `Magic` with real invention/magic-system sheets.
4. **Phase 4 (World Fabric)** — Upgrades the remaining 11 entity types (`Species`, `Culture`, `Event`, `Occupation`, `Condition`, `Resource`, `Language`, `Currency`, `Chapter`, `Note`, `Myth`) + updates `mairimashitaWorld.ts` to showcase them.

> **Backward Compatibility Guarantee:** All new fields are optional on `BaseEntity` / subtype interfaces in `src/types.ts`, and `TraitListEditor` / viewer parsers handle both legacy plain text and structured JSON arrays seamlessly—so zero existing user vaults or `.nexus` / `.fa` imports break.
