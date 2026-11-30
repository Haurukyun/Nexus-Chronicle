import { WorldData, Character, Location, Event, Species, Language, Culture, Chapter, Note, Myth, PoliticalGroup, Religion, Organization, Magic, Tech, Ability, Item, Occupation, Condition, Resource, Currency } from '../types';

/**
 * Mairimashita! Iruma-kun (Welcome to Demon School! Iruma-kun) - Reference Test Realm
 * Complete, rich, lore-accurate universe demonstrating every category and field in Nexus Chronicle.
 * Populated with canonical manga, official fanbook, and wiki details across all 21 entity types.
 */
export const mairimashitaWorld: WorldData = {
  id: 'realm-mairimashita-iruma-kun',
  name: 'Netherworld (Makai) — Babyls Chronicle',
  description: 'The vibrant, chaotic Netherworld (Makai) ruled by demons. At Babyls Demon School, human boy Suzuki Iruma conceals his humanity while forging unbreakable bonds, raising his demon rank, and rising toward the vacant Demon King throne.',
  createdAt: 1700000000000,
  lastModified: 1710000000000,
  worldPhase: 'golden',
  trash: [],
  mapImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
  mapConnections: [
    {
      id: 'conn-babyls-mansion',
      sourceId: 'loc-babyls-school',
      targetId: 'loc-sullivan-mansion',
      type: 'magic',
      label: 'Grand Flying Carriage Way'
    },
    {
      id: 'conn-babyls-walter',
      sourceId: 'loc-babyls-school',
      targetId: 'loc-walter-park',
      type: 'trade',
      label: 'Magical Transit Rail'
    },
    {
      id: 'conn-babyls-royalone',
      sourceId: 'loc-babyls-school',
      targetId: 'loc-royal-one',
      type: 'magic',
      label: 'Sealed Sanctuary Stairway'
    }
  ],
  sidebarGroupOrder: ['story', 'world', 'groups', 'details'],
  hiddenFields: {},
  factionRelations: [
    {
      id: 'rel-seitokai-misfits',
      factionAId: 'pol-babyls-student-council',
      factionBId: 'org-misfit-class',
      tension: 75,
      notes: 'Azazel Ameri secretly protects, mentors, and supervises the Abnormal Class while maintaining strict disciplinary appearances.',
      lastUpdated: 1710000000000
    },
    {
      id: 'rel-sixfingers-crowns',
      factionAId: 'rel-six-fingers',
      factionBId: 'pol-thirteen-crowns',
      tension: -90,
      notes: 'The Six Fingers conspire under Baal to overthrow the Thirteen Crowns and revert Makai to primordial chaos (Return to Origins).',
      lastUpdated: 1710000000000
    }
  ],
  sessionLogs: [
    {
      id: 'sess-harvest-festival-climax',
      sessionNumber: 1,
      realDate: '2024-03-15',
      inGameDate: 'Year 667, Month of Demon',
      title: 'Harvest Festival Climax: Bloom of the Legend Leaf',
      summary: 'Iruma and Shax Lied secure the Seed of the Legendary Leaf and bloom the colossal World Tree, earning the title of Young King.',
      characterIds: ['char-iruma-suzuki', 'char-asmodeus-alice', 'char-valac-clara', 'char-azazel-ameri'],
      locationIds: ['loc-babyls-school'],
      milestones: ['Ameri awarded Iruma Daleth (Rank 4)', 'Naberius Kallego acknowledged the triumph'],
      createdAt: 1700000000000,
      lastModified: 1710000000000
    }
  ],
  plotThreads: [
    {
      id: 'plot-demon-king-succession',
      title: 'The Prophecy of the Demon King',
      status: 'open',
      description: 'Who will succeed Derkila? The missing Demon King left behind his Royal One, the Ring of Solomon, and a prophecy awaiting one from another realm.',
      linkedEntityIds: ['char-iruma-suzuki', 'item-solomon-ring', 'myth-demon-king-derkila', 'pol-thirteen-crowns'],
      clues: [],
      createdAt: 1700000000000,
      lastModified: 1710000000000
    }
  ],
  entities: [
    // ==========================================
    // 1. STORY / LORE: CHAPTERS
    // ==========================================
    {
      id: 'chap-1-demon-school',
      name: 'Act I: Iruma-kun at Demon School',
      type: 'chapter',
      arcOrAct: 'Act I — Entrance Ceremony',
      chapterStatus: 'Final',
      povCharacter: 'Suzuki Iruma',
      timelineDate: 'Year 666, Spring',
      keyBeats: JSON.stringify([
        { name: 'The Sale & Adoption', note: 'Sold to Archdemon Lord Sullivan and enrolled at Babyls' },
        { name: 'Entrance Ceremony Taboo', note: 'Recites Cherusil and survives Asmodeus duel via German suplex' },
        { name: 'Familiar & Ring of Gluttony', note: 'Summons Kallego as a fluffy chick and claims the Ring' },
      ]),
      tags: ['arc', 'babyls', 'origin', 'manga-vol-1'],
      otherNamesAndEpithets: 'Entrance Ceremony Arc (Chapters 1–7)',
      description: 'Human youth Suzuki Iruma is sold by his negligent parents to the Archdemon Lord Sullivan. Adopted as Sullivan’s cherished grandson, Iruma enters Babyls Demon School, accidentally recites the forbidden taboo spell Cherusil at the podium, and defeats top freshman Asmodeus Alice in a duel via instinctive German suplex.',
      content: `### Key Story Beats
1. **The Sale & Adoption:** 14-year-old Suzuki Iruma is sold to Sullivan in exchange for money. Sullivan begs Iruma to become his grandson; unable to refuse a desperate plea, Iruma accepts.
2. **Entrance Ceremony Speech:** Thrust onto the podium in place of valedictorian Asmodeus Alice, Iruma reads Sullivan's prepared speech—the forbidden taboo spell *Cherusil*, which prevents him from falling for the entire day.
3. **The Suplex Duel:** Humiliated, Asmodeus challenges Iruma to a duel. Using his Overwhelming Crisis Evasion, Iruma dodges every fireball and accidentally knocks Asmodeus out with a German suplex, earning his eternal fealty.
4. **Familiar Summoning:** Using Sullivan's demon-crest parchment instead of blank paper, Iruma accidentally summons his own strict teacher, Naberius Kallego, as a fluffy purple chick familiar.
5. **The Ring of Gluttony:** During the flying rank exam, Iruma discovers the golden Ring of Gluttony hidden in the Owl's secret nest and earns Rank Alef (1).`,
      lastModified: 1710000000000,
      order: '1',
      finishedSwitch: true,
      isFinished: true,
      eventIds: ['evt-ceremony-duel'],
      locationIds: ['loc-babyls-school', 'loc-sullivan-mansion'],
      pairedConnectedNotes: ['note-demon-king-prophecy'],
      spoilerNotes: 'Iruma’s crisis evasion reflex makes him untouchable even to noble flame magic, and Kallego’s familiar contract binds for one full year (later renewed).',
      customAttributes: {
        'Manga Chapters': 'Chapters 1–7 (Volume 1)',
        'Anime Episodes': 'Season 1, Episodes 1–4',
        'Iruma Starting Rank': 'Alef (1)'
      }
    } as Chapter,
    {
      id: 'chap-2-royal-one',
      name: 'Act II: The Misfit Class & Royal One',
      type: 'chapter',
      arcOrAct: 'Act II — Royal One',
      chapterStatus: 'Final',
      povCharacter: 'Suzuki Iruma (Wicked Phase)',
      timelineDate: 'Year 666, Autumn',
      keyBeats: JSON.stringify([
        { name: 'Ali-san’s Wicked Phase', note: 'Transforms Iruma into the commanding Irumean persona' },
        { name: 'Unanimous Faculty Seals', note: 'All 13 Misfit students rally to win every teacher’s seal' },
        { name: 'Opening the Golden Doors', note: 'Iruma sits upon Derkila’s throne in Royal One' },
      ]),
      tags: ['arc', 'misfits', 'derkila', 'evil-cycle'],
      otherNamesAndEpithets: 'Royal One Arc (Chapters 54–69)',
      description: 'Facing ridicule and an uninviting basement classroom, the Misfit Class unites under a Wicked-Phase Iruma to secure unanimous approval seals from every Babyls faculty professor and reopen the Royal One, the sacred chamber of Demon King Derkila.',
      content: `### Key Story Beats
1. **The Basement Eviction:** Relegated to a run-down room in the basement, the Misfit Class is mocked as hopeless troublemakers.
2. **Ali-san’s Wicked Phase:** To help Iruma demand better treatment, Alicred induces an artificial Wicked Phase (Evil Cycle) in Iruma, turning him into a calm, commanding, black-clad sovereign.
3. **The Royal One Challenge:** Wicked-Phase Iruma storms the faculty lounge and demands transfer to the *Royal One*. Naberius Kallego sets an "impossible" condition: collect the approval seals of all Babyls faculty within three days—including the Demon Border Patrol liaison and stubborn department heads.
4. **Classwide Triumph:** Each Misfit uses their unique bloodline talent—from Jazz's sleight-of-hand and Clara's distractions to Sabnock's pride and Asmodeus's support—to win over every teacher.
5. **Opening the Golden Doors:** The Misfit Class unlocks the Royal One, where Iruma instinctively sits upon Derkila’s throne as the chamber’s stained glass illuminates him.`,
      lastModified: 1710000000000,
      order: '2',
      finishedSwitch: true,
      isFinished: true,
      locationIds: ['loc-royal-one', 'loc-babyls-school'],
      pairedConnectedNotes: ['note-wicked-phase', 'note-demon-king-prophecy'],
      spoilerNotes: 'Kallego placed nearly impossible requirements expecting failure, yet secretly respected Iruma’s leadership; this event cements the Misfits as a true unit.',
      customAttributes: {
        'Manga Chapters': 'Chapters 54–69 (Volumes 7–8)',
        'Anime Episodes': 'Season 2, Episodes 4–9',
        'Condition Cleared': 'Unanimous Faculty Seal Approval'
      }
    } as Chapter,

    // ==========================================
    // 1. STORY / LORE: LORE NOTES
    // ==========================================
    {
      id: 'note-demon-king-prophecy',
      name: 'The Demon King Prophecy',
      type: 'note',
      noteCategory: 'Prophecy',
      canonStatus: 'Canon',
      tags: ['prophecy', 'royalty', 'lore', 'solomon-ring'],
      otherNamesAndEpithets: 'Prophecy of the Next Demon King, Scroll of the Throne',
      description: 'Ancient decree preserved in the Netherworld regarding the ascension of the next Demon King: "He shall make all demons his servants, he shall form blood pacts and heal all demonkind. He descends from a foreign realm, wearing Solomon’s golden ring upon his right hand."',
      notes: '1) "Make all demons his servants" -> Iruma accidentally subjugated a demon (Kallego) as his familiar.\n2) "Form blood pacts and heal all demonkind" -> Human blood heals demon wounds instantly.\n3) "Descends from a foreign realm" -> Iruma comes from the Human World.\n4) "Wearing Solomon’s golden ring on his right hand" -> Iruma bears the Ring of Gluttony.',
      textNote: 'Discovered by Azazel Ameri’s father and preserved within Babyls and Thirteen Crowns archives. Baal and the Six Fingers also know fragments of this text and seek to subvert or destroy the candidate.',
      lastModified: 1710000000000,
      finishedSwitch: true,
      isFinished: true,
      pairedConnectedChapters: ['chap-1-demon-school', 'chap-2-royal-one'],
      pairedConnectedCharacter: ['char-iruma-suzuki', 'char-azazel-ameri'],
      pairedConnectedItems: ['item-solomon-ring'],
      pairedConnectedMyths: ['myth-demon-king-derkila', 'myth-origin-solomon-ring'],
      pairedConnectedPolGroups: ['pol-thirteen-crowns'],
      spoilerNotes: 'Every single line matches Iruma’s exact circumstances as a human from Earth.',
      customAttributes: {
        'Verification Status': '4 / 4 Clauses Fulfilled by Iruma',
        'Primary Custodian': 'Thirteen Crowns / Azazel Household'
      }
    } as Note,
    {
      id: 'note-wicked-phase',
      name: 'Wicked Phase (Evil Cycle) Anatomy',
      type: 'note',
      noteCategory: 'Mechanics',
      canonStatus: 'Canon',
      tags: ['biology', 'stress', 'instinct', 'akudoki'],
      otherNamesAndEpithets: 'Evil Cycle, Akudoki, Demon Stress Period',
      description: 'A biological safety release mechanism inherent to all demons. When stress accumulates beyond normal thresholds, a demon enters their Evil Cycle, amplifying destructive impulses, mana potency, and ruthless charisma until their malice is vented.',
      notes: '• Typical duration: Several days depending on stress buildup.\n• Return to Origins: Extreme regression where a demon permanently abandons modern restraint for primordial cruelty.\n• Iruma Exception: Being human, Iruma has no natural Evil Cycle; Ali-san simulated one using ring magic.',
      textNote: 'Babyls teaches students to manage their Wicked Phase safely through controlled battler competitions and physical exertion rather than harming civilians.',
      lastModified: 1710000000000,
      finishedSwitch: true,
      isFinished: true,
      pairedConnectedChapters: ['chap-2-royal-one'],
      pairedConditionsOther: ['cond-wicked-phase'],
      pairedConnectedCharacter: ['char-iruma-suzuki'],
      pairedConnectedRaces: ['spc-demon'],
      spoilerNotes: 'Ali-san simulated a false Wicked Phase inside Iruma using the Ring of Gluttony, unlocking his "Irumean" persona.',
      customAttributes: {
        'Japanese Term': 'Akudoki (悪周期)',
        'Trigger': 'Accumulated Demonic Stress / Mana Pressure'
      }
    } as Note,

    // ==========================================
    // 1. STORY / LORE: MYTHS / LEGENDS
    // ==========================================
    {
      id: 'myth-demon-king-derkila',
      name: 'The Legend of Demon King Derkila',
      type: 'myth',
      moralOrTheme: 'True sovereignty unites demonkind through charisma and wonder rather than tyranny.',
      historicalTruth: 'Derkila did not perish—his mana persists inside Alicred, the Legendary Leaf, and Babyls itself.',
      symbolism: 'Royal crimson robes, stained glass throne, the absent golden crown',
      culturalVariants: JSON.stringify([
        { name: 'Babyls Official Lore', note: 'Revered as the visionary patron of the academy' },
        { name: 'Six Fingers Distortion', note: 'Baal claims Derkila’s peace made demons weak and betrayed their origins' },
      ]),
      tags: ['myth', 'derkila', 'legend', 'demon-king'],
      otherNamesAndEpithets: 'The Absent Sovereign, Delkira',
      description: 'The supreme ruler who unified the Netherworld through charismatic whimsy, boundless mana, and awe-inspiring magic. Hundreds of years ago, Derkila vanished without naming an heir, leaving Makai in an uneasy peace presided over by the Thirteen Crowns.',
      traditions: 'Commemorated through the preserved Royal One classroom at Babyls, the Thirteen Crowns council seats, and the Demon King selection process.',
      lastModified: 1710000000000,
      finishedSwitch: true,
      isFinished: true,
      pairedConnectedNotes: ['note-demon-king-prophecy'],
      pairedOtherMyths: ['myth-origin-solomon-ring'],
      pairedConnectedCharacter: ['char-sullivan', 'char-iruma-suzuki'],
      pairedConnectedLocations: ['loc-royal-one', 'loc-babyls-school'],
      pairedConnectedRaces: ['spc-demon'],
      pairedConnectedPolGroups: ['pol-thirteen-crowns'],
      pairedConnectedRelGroups: ['rel-devotees-derkila'],
      pairedItems: ['item-solomon-ring'],
      spoilerNotes: 'Derkila’s mana residue still lives inside the Ring of Solomon (Alicred), inside the Legendary Leaf, and within Babyls itself. Sullivan was his closest attendant and refuses to take the throne out of loyalty.',
      customAttributes: {
        'Final Rank': 'Yodh (10)',
        'Signature Color': 'Royal Crimson & Gold',
        'Known Attendant': 'Lord Sullivan'
      }
    } as Myth,
    {
      id: 'myth-origin-solomon-ring',
      name: 'The Genesis of the Ring of Gluttony',
      type: 'myth',
      moralOrTheme: 'Power devours the unworthy, yet bends to an empty, selfless vessel.',
      historicalTruth: 'Contains the sealed consciousness of Alicred (an anagram of Derkila).',
      symbolism: 'Ravenous golden band, floating mana eye, crimson gem',
      culturalVariants: JSON.stringify([
        { name: 'Owl’s Nest Rumor', note: 'Students believe it is a cursed trinket for last-place freshmen' },
        { name: 'Azazel Scroll', note: 'Identifies Solomon’s golden ring as the mark of the foreign Demon King' },
      ]),
      tags: ['relic', 'solomon', 'gluttony', 'alicred'],
      otherNamesAndEpithets: 'Legend of Solomon’s Golden Ring',
      description: 'Forged during the primordial era of Makai, this ravenous golden ring feeds relentlessly on magical aura and evolves alongside its wearer’s demon rank. Said to choose only the prophesied bearer from another world.',
      traditions: 'Hidden inside the Owl’s nest at Babyls Demon School, awarded only to the freshman who draws the lowest or most anomalous familiar/rank placement.',
      lastModified: 1710000000000,
      finishedSwitch: true,
      isFinished: true,
      pairedConnectedNotes: ['note-demon-king-prophecy'],
      pairedOtherMyths: ['myth-demon-king-derkila'],
      pairedConnectedCharacter: ['char-iruma-suzuki'],
      pairedConnectedLocations: ['loc-babyls-school'],
      pairedItems: ['item-solomon-ring'],
      spoilerNotes: 'Alicred (Ali-san) awakens once the wearer reaches Rank Gimel (3) and is an anagram of Derkila (A-l-i-c-r-e-d <-> D-e-r-k-i-l-a).',
      customAttributes: {
        'Awakening Threshold': 'Rank Gimel (3)',
        'Avatar Name': 'Alicred (Ali-san)'
      }
    } as Myth,

    // ==========================================
    // 2. WORLD: CHARACTERS (Folders & Files)
    // ==========================================
    {
      id: 'folder-char-students',
      name: 'Babyls Students & Misfits',
      type: 'character',
      tags: ['folder', 'students', 'babyls'],
      isCategory: true,
      categorySwitch: true,
      categoryDescription: 'Enrolled Babyls Demon School students, including the Misfit Class (1-A) and Student Council leadership.',
      description: 'Folder containing Babyls Demon School student dossiers—the Misfit Class trio and Student Council President Azazel Ameri.',
      lastModified: 1710000000000,
      finishedSwitch: true,
      isFinished: true
    } as Character,
    {
      id: 'folder-char-faculty',
      name: 'Babyls Faculty & Archdemons',
      type: 'character',
      tags: ['folder', 'faculty', 'archdemons'],
      isCategory: true,
      categorySwitch: true,
      categoryDescription: 'Senior educators, Three Greats, and Thirteen Crowns leaders overseeing Babyls and the Netherworld.',
      description: 'Folder containing Babyls leadership and faculty profiles—Chair-Demon Lord Sullivan and Head Teacher Naberius Kalego.',
      lastModified: 1710000000000,
      finishedSwitch: true,
      isFinished: true
    } as Character,
    {
      id: 'char-iruma-suzuki',
      name: 'Suzuki Iruma',
      type: 'character',
      characterStatus: 'Active / Alive',
      alignment: 'Neutral Good',
      combatRole: 'Strategist',
      firstAppearance: 'Season 1, Ep 1 — Iruma-kun from Demon School',
      motivations: JSON.stringify([
        { name: 'Protect his Babyls friends and Misfit Class', note: 'Values his newfound Netherworld family above all else' },
        { name: 'Live a happy, peaceful life without standing out (ironically failing)', note: 'Keeps rising in rank through sheer kindness' },
      ]),
      flawsAndFears: JSON.stringify([
        { name: 'Cannot refuse a desperate plea', note: 'Lifelong conditioning from his negligent parents' },
        { name: 'Secrecy of his human identity', note: 'Discovery risks being eaten or hunted by demons' },
      ]),
      mannerisms: JSON.stringify([
        { name: 'Eats mountains of food at superhuman speed', note: 'Developed from surviving extreme poverty' },
        { name: 'Instinctive dodging reflex (Overwhelming Crisis Evasion)', note: 'Even catches arrows and fireballs unconsciously' },
      ]),
      parentId: 'folder-char-students',
      tags: ['protagonist', 'human', 'student', 'misfits', 'young-king'],
      otherNamesAndEpithets: 'Iruma-kun, Irumi (Evil Idol), Irumean (Wicked Phase), Young King',
      titles: 'Grandson of Sullivan, Rank He (5), Co-Winner of the Harvest Festival (Young King), Member of the Misfit Class',
      sex: 'Male',
      age: '15',
      height: '158 cm',
      weight: '49 kg',
      bloodType: 'O',
      mbti: 'ISFJ',
      enneagram: '9w1 sp/so',
      socionics: 'SEI',
      temperament: 'Phlegmatic',
      zodiac: 'Libra',
      birthDate: 'October 4',
      deathDate: '',
      ethnicity: 'Japanese (Human World)',
      isDead: false,
      deadSwitch: false,
      finishedSwitch: true,
      isFinished: true,
      powerLevel: 'Rank 5 (He)',
      statBlockMode: 'rpg-d20',
      stats: {
        strength: '12 (+1)',
        dexterity: '20 (+5)',
        constitution: '16 (+3)',
        intelligence: '14 (+2)',
        wisdom: '18 (+4)',
        charisma: '19 (+4)'
      },
      customStats: [
        { id: 'cs-evasion', label: 'Crisis Evasion', value: '100', max: '100' },
        { id: 'cs-mana', label: 'Ring Mana Charge', value: '85', max: '100' },
        { id: 'cs-appetite', label: 'Feast Capacity', value: '999', max: '1000' }
      ],
      personalityTraits: JSON.stringify([
        { name: 'Overwhelming kindness', note: 'Always prioritizes others over himself' },
        { name: 'Pushover', note: 'Unable to refuse requests ("Please, I beg of you!")' },
        { name: 'Godlike Evasion Instinct' },
        { name: 'Boundless Appetite' },
        { name: 'Unexpected Charisma', note: 'Surges dramatically during his Wicked Phase' }
      ]),
      traits: JSON.stringify([
        { name: 'Blue hair with signature ahoge cowlick' },
        { name: 'No demonic horns, wings, or tail', note: 'Human anatomy hidden beneath Babyls uniform' },
        { name: 'Ring of Solomon on right hand' }
      ]),
      skills: 'Overwhelming Crisis Evasion, Demonic Archery (100 Shots 100 Hits), Cooking, Housekeeping, Piano (Evil Idol training)',
      knownSkills: 'Overwhelming Crisis Evasion, Pandoroola (Hundred-Pierce Bow), Evidol Choreography & Singing, Survival Foraging',
      knownSpells: 'Cherusil (Taboo Transformation), Fractal (Weight Alteration), La Fire, Libera (Familiar Summoning)',
      knownLanguage: 'Japanese (Native), Demonic Script / Makai-go (Fluent via Sullivan’s translation spell)',
      knownMagic: 'Ring of Gluttony Mana Discharge (fueled by Sullivan’s stored mana)',
      knownTech: 'Demonic Communicator (Gyphone), Magitools Apparatus & Fireworks Mortar',
      possessedItems: 'The Ring of Gluttony (Solomon’s Ring), First Love Memories (borrowed volumes), Bow of Feather (from Barbatos Bachiko)',
      possessedCurrencies: 'Demonic Credits (Gella), Babyls Merit Points (CP)',
      description: `A 15-year-old human boy sold by his selfish, negligent parents to the Archdemon Lord Sullivan in exchange for money. Brought to the Netherworld and adopted as Sullivan’s cherished grandson, Iruma enrolls at Babyls Demon School under one absolute rule: if demons discover he is human, they will devour him.

Despite wanting nothing more than a quiet, peaceful life, Iruma’s lifelong survival instincts and inability to turn down a sincere plea thrust him straight into the spotlight. On his very first day, he unwittingly recites the Forbidden Chant, dodges every attack from top freshman Asmodeus Alice, and defeats him in a duel—earning Alice’s undying loyalty. Soon after, he accidentally binds homeroom teacher Naberius Kalego as his fluffy chick familiar and befriends the eccentric Valac Clara, forming the inseparable "Love Trio."

Placed in the Misfit Class, Iruma repeatedly reshapes Babyls and the Netherworld through sheer empathy and grit:
- **Battler Party (Season 1):** Foils Amy Kiriwo’s plot to destroy the school using the Ring of Gluttony’s mana discharge, earning Rank Gimel (3).
- **Royal One & Wicked Phase (Season 2):** Temporarily enters his charismatic "Irumean" Wicked Phase (via Alicred), rallying the Misfit Class to secure the legendary Royal One classroom from the Student Council.
- **Walter Park (Season 2):** Confronts the Six Fingers’ rampaging Magical Beasts alongside his classmates, unlocking the true name of the Ring’s spirit, **Alicred**.
- **Harvest Festival (Season 3):** Trains in demonic archery under Barbatos Bachiko and blooms the **Legendary Leaf** alongside Shax Lied, earning the title of **Young King** and ascending to **Rank He (5)**.`,
      lastModified: 1710000000000,
      notes: 'Trained in demonic archery by Barbatos Bachiko of the Three Heroes’ clan. Co-won the Harvest Festival with Shax Lied by blooming the Legendary Leaf, earning Rank He (5) alongside the entire Misfit Class.',
      privateNotes: 'Human blood heals demons instantly, as revealed when he healed the Guardian Chick in the Valley during the Rank Exam. Also performed onstage as "Irumi" with Kuromu’s Evidol troupe.',
      spoilerNotes: 'The Ring of Solomon contains Alicred, who shares a direct bond with Derkila’s legacy. Only Sullivan, Opera, Balam Shichiro, Azazel Ameri (suspected/confirmed), and Bachiko know or suspect his humanity.',
      pairedRace: ['spc-human'],
      pairedProfession: ['occ-babyls-student'],
      pairedCurrentLocationNew: ['loc-sullivan-mansion', 'loc-royal-one'],
      pairedOriginLocationNew: ['loc-human-world'],
      relativesOfCharacter: ['char-sullivan'],
      allyResCharacter: ['char-asmodeus-alice', 'char-valac-clara', 'char-azazel-ameri', 'char-sullivan'],
      enemydResCharacter: ['char-kiriwo-amy'],
      complicatedResCharacter: ['char-kallego-naberius'],
      leadingOtherLeaders: ['org-magitools-battler'],
      pairedBelongingOtherGroups: ['org-misfit-class', 'org-magitools-battler'],
      pairedAllyPolGroups: ['pol-babyls-student-council'],
      pairedConnectionPolGroup: ['pol-thirteen-crowns'],
      pairedEnemyRelGroup: ['rel-six-fingers'],
      pairedConnectionRelGroup: ['rel-devotees-derkila'],
      pairedConnectionMagicGroup: ['mag-sullivan-circle'],
      pairedConnectionTechGroup: ['tech-gyphone'],
      pairedConnectedItems: ['item-solomon-ring', 'item-hatsukoi-memory'],
      pairedResources: ['res-mana-crystals', 'res-legendary-leaf-seed'],
      pairedSkills: ['abl-cherusil', 'abl-pandoroola'],
      pairedMagic: ['mag-sullivan-circle'],
      pairedTech: ['tech-gyphone'],
      pairedConditionsPositive: ['cond-absolute-evasion'],
      pairedConditionsOther: ['cond-wicked-phase'],
      pairedEvent: ['evt-ceremony-duel', 'evt-harvest-festival', 'evt-walter-park-incident'],
      pairedLanguage: ['lang-japanese-human', 'lang-makai-script'],
      relatedCultures: ['cul-demonic-nobility', 'cul-battler-culture'],
      pairedConnectedNotes: ['note-demon-king-prophecy', 'note-wicked-phase'],
      pairedConnectedMyths: ['myth-demon-king-derkila', 'myth-origin-solomon-ring'],
      relationalNotes: {
        'allyResCharacter:char-asmodeus-alice': 'Sworn loyal confidant after Iruma defeated him in the entrance duel.',
        'allyResCharacter:char-azazel-ameri': 'Secret shojo-manga reading partner and mutual crush.',
        'complicatedResCharacter:char-kallego-naberius': 'Strict homeroom teacher who is accidentally bound as Iruma’s fluffy chick familiar.'
      },
      customAttributes: {
        'Bloodline Magic': 'None (Human)',
        'Familiar': 'Naberius Kalego (Eggy-sensei)',
        'Rank Progression': 'Alef (1) → Beth (2) → Gimel (3) → Daleth (4) → He (5)',
        'Mentor': 'Barbatos Bachiko (Archery)',
        'Ring Mana Charge': '85/100',
        'Wicked Phase Trigger': 'Alicred Mana Resonance',
        'Secret Human Identity': 'true'
      },
      customAttributeTypes: {
        'Bloodline Magic': 'text',
        'Familiar': 'text',
        'Rank Progression': 'text',
        'Mentor': 'text',
        'Ring Mana Charge': 'number',
        'Wicked Phase Trigger': 'tag',
        'Secret Human Identity': 'boolean'
      },
      customAttributeCategories: {
        'Bloodline Magic': 'vitals',
        'Familiar': 'interpersonal',
        'Rank Progression': 'vitals',
        'Mentor': 'interpersonal',
        'Ring Mana Charge': 'inventory',
        'Wicked Phase Trigger': 'psychology',
        'Secret Human Identity': 'lore'
      },
      customAttributeNotes: {
        'Rank Progression': 'Achieved Rank He (5) by blooming the Legendary Leaf in the Harvest Festival.',
        'Ring Mana Charge': 'Stored mana from Lord Sullivan inside the Ring of Gluttony.',
        'Wicked Phase Trigger': 'Temporarily shifts personality to confident "Irumean" during the Royal One arc.',
        'Secret Human Identity': 'Known to Sullivan, Opera, Balam Shichiro, and Barbatos Bachiko; suspected by Ameri.'
      },
      coordinates: { x: 380, y: 440 }
    } as Character,
    {
      id: 'char-asmodeus-alice',
      name: 'Asmodeus Alice (Azz-kun)',
      type: 'character',
      characterStatus: 'Active / Alive',
      alignment: 'Lawful Good',
      combatRole: 'Striker',
      firstAppearance: 'Season 1, Ep 1 — Iruma-kun from Demon School',
      motivations: JSON.stringify([
        { name: 'Serve Suzuki Iruma as his most loyal spear', note: 'Swore fealty after losing the entrance duel' },
        { name: 'Uphold the honor of the Asmodeus bloodline', note: 'Trains relentlessly in fire and martial arts' },
      ]),
      flawsAndFears: JSON.stringify([
        { name: 'Overzealous devotion to Iruma', note: 'Often turns minor praise into grand proclamations' },
        { name: 'Conceals his true bloodline magic', note: 'Refuses to rely on seduction-based Asmodeus magic' },
      ]),
      mannerisms: JSON.stringify([
        { name: 'Immaculate posture and formal etiquette', note: 'Drops all composure whenever Iruma-sama is endangered' },
      ]),
      parentId: 'folder-char-students',
      tags: ['noble', 'fire', 'valedictorian', 'misfits'],
      otherNamesAndEpithets: 'Azz-kun, Flame of Asmodeus, Alice-chan (by Clara)',
      titles: 'Valedictorian of Freshman Class, Rank Daleth (4), Heir of the Asmodeus Household',
      sex: 'Male',
      age: '15',
      height: '178 cm',
      weight: '62 kg',
      bloodType: 'A',
      mbti: 'ISTJ',
      enneagram: '1w2 so/sp',
      socionics: 'LSI',
      temperament: 'Choleric-Melancholic',
      zodiac: 'Gemini',
      birthDate: 'June 6',
      ethnicity: 'Asmodeus Noble Clan (Makai)',
      isDead: false,
      finishedSwitch: true,
      isFinished: true,
      powerLevel: 'Rank 4 (Daleth)',
      statBlockMode: 'rpg-d20',
      stats: {
        strength: '16 (+3)',
        dexterity: '18 (+4)',
        constitution: '15 (+2)',
        intelligence: '18 (+4)',
        wisdom: '14 (+2)',
        charisma: '18 (+4)'
      },
      personalityTraits: JSON.stringify([
        { name: 'Fiercely Dignified' },
        { name: 'Aristocratic Pride' },
        { name: 'Fanatically Loyal to Iruma', note: 'Sworn spear & best friend ("Iruma-sama!")' },
        { name: 'Explosive Temper', note: 'Toward anyone who disrespects Iruma' },
        { name: 'Surprisingly Studious' }
      ]),
      traits: JSON.stringify([
        { name: 'Silky pink-lilac hair' },
        { name: 'Noble crimson-and-white coat' },
        { name: 'Aristocratic flame aura' },
        { name: 'Long slender demonic tail' }
      ]),
      skills: 'High-tier Fire Magic, Academic Excellence, Martial Combat, Noble Etiquette',
      knownSkills: 'Abysmal Flame, Phoenix Lance, Gorgon Snake Summoning, Tactical Analysis',
      knownSpells: 'La Fire, Cherusil, Fire Magic: Phoenix Lance',
      knownLanguage: 'Demonic Script (Makai-go)',
      knownMagic: 'Elemental Fire Magic (refuses to use his hereditary Lust/Asmodeus Bloodline Magic)',
      knownTech: 'Demonic Communicator (Gyphone), Magitools Workshop Tools',
      possessedItems: 'Asmodeus Noble Crest Ring, Babyls Uniform',
      possessedCurrencies: 'Demonic Credits (Gella)',
      description: `The brilliant, aristocratic scion of the Asmodeus household and son of Thirteen Crowns member Asmodeus Amaryllis. Entering Babyls Demon School as the top-scoring freshman valedictorian, Alice initially planned to assert his dominance—only to be humiliated and cleanly bested by Suzuki Iruma’s Overwhelming Crisis Evasion and a German suplex during the entrance ceremony.

Recognizing Iruma’s apparent "strength" and later falling in awe of his selfless character, Alice pledges himself eternally as Iruma’s most loyal spear and closest confidant. Though fiercely proud, formal, and quick to erupt against anyone who disrespects Iruma, Alice genuinely matures alongside the Misfit Class—even forming a chaotic sibling-like bond with Valac Clara inside the "Love Trio."

In combat, Alice wields devastating high-tier elemental fire magic (such as **Abysmal Flame** and **Phoenix Lance**) and commands a White Gorgon Snake familiar. During preparations for the **Harvest Festival (Season 3)**, he trains under Balam Shichiro alongside Sabnock Sabro to sharpen his mana efficiency and martial discipline, and bravely defends the Walter Park prisoners during the Six Fingers’ attack.`,
      lastModified: 1710000000000,
      notes: 'Forms the "Love Trio" alongside Iruma and Clara. Trained under Balam Shichiro during Harvest Festival preparations and fought alongside Sabnock Sabro against Six Fingers beast-summoners at Walter Park.',
      privateNotes: 'Despite his noble upbringing, Alice secretly cherishes the simple moments spent eating meals and studying with Iruma and Clara in the Misfit classroom.',
      spoilerNotes: 'His true Asmodeus Bloodline Magic is kept strictly secret and unrevealed even to allies because he finds it unseemly compared to his chosen flame magic.',
      pairedRace: ['spc-demon'],
      pairedProfession: ['occ-babyls-student'],
      pairedCurrentLocationNew: ['loc-babyls-school', 'loc-royal-one'],
      allyResCharacter: ['char-iruma-suzuki', 'char-valac-clara'],
      pairedBelongingOtherGroups: ['org-misfit-class', 'org-magitools-battler'],
      pairedAllyPolGroups: ['pol-babyls-student-council'],
      pairedConnectionPolGroup: ['pol-thirteen-crowns'],
      pairedEnemyRelGroup: ['rel-six-fingers'],
      pairedBelongingMagicGroup: ['mag-bloodline-circle'],
      pairedTech: ['tech-gyphone'],
      pairedSkills: ['abl-phoenix-blast', 'abl-cherusil'],
      pairedEvent: ['evt-ceremony-duel', 'evt-harvest-festival', 'evt-walter-park-incident'],
      pairedLanguage: ['lang-makai-script'],
      relatedCultures: ['cul-demonic-nobility'],
      relationalNotes: {
        'allyResCharacter:char-iruma-suzuki': 'Devoted subordinate and best friend ("Iruma-sama!").',
        'allyResCharacter:char-valac-clara': 'Frequent bickering partner, yet fiercely protective of her as part of Iruma’s trio.'
      },
      customAttributes: {
        'Bloodline Magic': 'Sealed / Secret (Uses Fire Magic)',
        'Familiar': 'White Gorgon Snake',
        'Mother': 'Asmodeus Amaryllis (Thirteen Crowns)',
        'Fire Mastery': '92/100',
        'Rank Progression': 'Gimel (3) → Daleth (4)',
        'Sworn Spear of Iruma': 'true'
      },
      customAttributeTypes: {
        'Bloodline Magic': 'text',
        'Familiar': 'text',
        'Mother': 'text',
        'Fire Mastery': 'number',
        'Rank Progression': 'text',
        'Sworn Spear of Iruma': 'boolean'
      },
      customAttributeCategories: {
        'Bloodline Magic': 'vitals',
        'Familiar': 'interpersonal',
        'Mother': 'interpersonal',
        'Fire Mastery': 'vitals',
        'Rank Progression': 'vitals',
        'Sworn Spear of Iruma': 'lore'
      },
      customAttributeNotes: {
        'Bloodline Magic': 'Refuses to rely on his hereditary Asmodeus magic, fighting exclusively with flames.',
        'Fire Mastery': 'Top-ranked freshman valedictorian; trained by Balam Shichiro for the Harvest Festival.',
        'Sworn Spear of Iruma': 'Pledged absolute loyalty after his entrance-ceremony duel with Iruma.'
      },
      coordinates: { x: 420, y: 460 }
    } as Character,
    {
      id: 'char-valac-clara',
      name: 'Valac Clara',
      type: 'character',
      characterStatus: 'Active / Alive',
      alignment: 'Chaotic Good',
      combatRole: 'Support',
      firstAppearance: 'Season 1, Ep 3 — Iruma & Clara',
      motivations: JSON.stringify([
        { name: 'Play with Iruma-chi and Azz-Azz forever', note: 'Genuine friendship rather than transactional favors' },
      ]),
      flawsAndFears: JSON.stringify([
        { name: 'Fear of being used for her Toy Toy ability', note: 'Previously exploited by classmates before meeting Iruma' },
      ]),
      mannerisms: JSON.stringify([
        { name: 'Wears mismatched animal slippers (Connor & Murf)', note: 'Never stops singing, bouncing, or pulling snacks from pockets' },
      ]),
      parentId: 'folder-char-students',
      tags: ['chaos', 'bloodline', 'misfits', 'love-trio'],
      otherNamesAndEpithets: 'Clara-chan, Chaos Gremlin, Lady of Play',
      titles: 'Rank Daleth (4), Valac Troublemaker, Misfit Class Mascot',
      sex: 'Female',
      age: '15',
      height: '155 cm',
      weight: '45 kg',
      bloodType: 'B',
      mbti: 'ENFP',
      enneagram: '7w6 sx/so',
      socionics: 'IEE',
      temperament: 'Sanguine',
      zodiac: 'Taurus',
      birthDate: 'May 5',
      ethnicity: 'Valac Forest Clan (Makai)',
      isDead: false,
      finishedSwitch: true,
      isFinished: true,
      powerLevel: 'Rank 4 (Daleth)',
      statBlockMode: 'custom',
      customStats: [
        { id: 'cs-chaos', label: 'Chaos Energy', value: '100', max: '100' },
        { id: 'cs-pocket', label: 'Toybox Replicas', value: '1000', max: '1000' },
        { id: 'cs-play', label: 'Playtime Stamina', value: '95', max: '100' }
      ],
      personalityTraits: JSON.stringify([
        { name: 'Inexhaustible Energy' },
        { name: 'Erratic & Eccentric' },
        { name: 'Unconditionally Affectionate' },
        { name: 'Playful Chaos Gremlin' },
        { name: 'Perceptive About Loneliness' }
      ]),
      traits: JSON.stringify([
        { name: 'Lime-green hair with twin curled horns' },
        { name: 'Sentient green slippers (Connor & Murf)' },
        { name: 'Dual apron pockets', note: 'Replicates any object she has seen via Toy Box' }
      ]),
      skills: 'Toy Box Object Replication, Seduction Illusion (Toy Box: Playroom), Acrobatic Chaos',
      knownSkills: 'Bloodline Magic: Toy Box (Suits), Toy Box: Playroom (Labyrinth), Musical Performance',
      knownSpells: 'Cherusil, La Fire (basic)',
      knownLanguage: 'Demonic Script (Makai-go)',
      knownMagic: 'Valac Bloodline Magic — Toy Box',
      knownTech: 'Demonic Communicator (Gyphone), Magitools Gadgets',
      possessedItems: 'Connor & Murf (Sentient Slippers), Endless Snacks & Toys',
      possessedCurrencies: 'Babyls Merit Points (CP), Candy wrappers',
      description: `An irrepressible, lime-haired demon girl from the eccentric Valac clan, famous for her boundless energy, constant singing, and sentient animal slippers (**Connor** and **Murf**). Using her bloodline magic **Toy Box**, Clara can pull exact replicas of any item she has ever seen straight out of her apron pockets.

Before meeting Iruma, classmates only pretended to be her friend so she would hand out free snacks and valuables—leaving her secretly lonely beneath her cheerful chaos. When Iruma genuinely wanted to play with her without asking for anything in return, Clara bonded with him wholeheartedly and adopted both Iruma and Asmodeus Alice ("Azz-Azz") as her lifelong best friends.

During **Season 3**, Clara trains under Raim-sensei to develop her confidence and allure, evolving her magic into **Toy Box: Playroom**—a whimsical, mana-draining labyrinth domain that traps even seasoned Harvest Festival opponents in endless child’s play.`,
      lastModified: 1710000000000,
      notes: 'Trained with Raim-sensei before the Harvest Festival to master her "womanly charm" and Toy Box: Playroom. Her family home in the forest is equally chaotic and musical.',
      privateNotes: 'Her biggest unspoken fear is being abandoned or treated as a convenient snack dispenser again, though Iruma and Alice have completely erased that loneliness.',
      spoilerNotes: 'Her Toy Box can drain the mana and willpower of even elite hunters if she traps them inside her Playroom domain.',
      pairedRace: ['spc-demon'],
      pairedProfession: ['occ-babyls-student'],
      pairedCurrentLocationNew: ['loc-babyls-school', 'loc-royal-one'],
      allyResCharacter: ['char-iruma-suzuki', 'char-asmodeus-alice'],
      pairedBelongingOtherGroups: ['org-misfit-class', 'org-magitools-battler'],
      pairedAllyPolGroups: ['pol-babyls-student-council'],
      pairedEnemyRelGroup: ['rel-six-fingers'],
      pairedBelongingMagicGroup: ['mag-bloodline-circle'],
      pairedSkills: ['abl-cherusil'],
      pairedTech: ['tech-gyphone'],
      pairedEvent: ['evt-harvest-festival'],
      pairedLanguage: ['lang-makai-script'],
      relatedCultures: ['cul-demonic-nobility'],
      customAttributes: {
        'Bloodline Magic': 'Toy Box (Object Replication & Playroom)',
        'Familiar': 'Falfal',
        'Slippers': 'Connor (Right) & Murf (Left)',
        'Chaos Output': '98/100',
        'Love Trio Member': 'true'
      },
      customAttributeTypes: {
        'Bloodline Magic': 'text',
        'Familiar': 'text',
        'Slippers': 'text',
        'Chaos Output': 'number',
        'Love Trio Member': 'boolean'
      },
      customAttributeCategories: {
        'Bloodline Magic': 'vitals',
        'Familiar': 'interpersonal',
        'Slippers': 'inventory',
        'Chaos Output': 'psychology',
        'Love Trio Member': 'affiliations'
      },
      customAttributeNotes: {
        'Bloodline Magic': 'Replicates any item she has seen; expanded into Toy Box: Playroom during the Harvest Festival.',
        'Familiar': 'Rare chaotic familiar that even Clara struggles to read.',
        'Chaos Output': 'Boundless energy and unpredictable battlefield disruption.',
        'Love Trio Member': 'Inseparable best-friend trio with Iruma and Asmodeus.'
      },
      coordinates: { x: 340, y: 460 }
    } as Character,
    {
      id: 'char-azazel-ameri',
      name: 'Azazel Ameri',
      type: 'character',
      characterStatus: 'Active / Alive',
      alignment: 'Lawful Good',
      combatRole: 'Vanguard',
      firstAppearance: 'Season 1, Ep 6 — Ameri’s Theory',
      motivations: JSON.stringify([
        { name: 'Maintain order and prestige at Babyls Demon School', note: 'Leads the Student Council with iron discipline' },
        { name: 'Uncover the truth of First Love Memory', note: 'Secretly adores human romance manga' },
      ]),
      flawsAndFears: JSON.stringify([
        { name: 'Gets flustered around Iruma during manga readings', note: 'Struggles to separate romance tropes from reality' },
      ]),
      mannerisms: JSON.stringify([
        { name: 'Dramatic cape sweeps and towering presence', note: 'Uses Romanticist to fuel overwhelming physical strength' },
      ]),
      parentId: 'folder-char-students',
      tags: ['student-council', 'president', 'manga-lover', 'azazel'],
      otherNamesAndEpithets: 'Student Council President, Noble Fox, Red Queen',
      titles: 'President of Babyls Student Council, Rank Vav (6), Heir of Azazel Clan',
      sex: 'Female',
      age: '17',
      height: '190 cm',
      weight: '68 kg',
      bloodType: 'AB',
      mbti: 'ENTJ',
      enneagram: '3w4 so/sp',
      socionics: 'LIE',
      temperament: 'Choleric',
      zodiac: 'Cancer',
      birthDate: 'July 19',
      ethnicity: 'Azazel Noble Clan (Makai)',
      isDead: false,
      finishedSwitch: true,
      isFinished: true,
      powerLevel: 'Rank 6 (Vav)',
      statBlockMode: 'rpg-d20',
      stats: {
        strength: '19 (+4)',
        dexterity: '16 (+3)',
        constitution: '18 (+4)',
        intelligence: '16 (+3)',
        wisdom: '15 (+2)',
        charisma: '20 (+5)'
      },
      personalityTraits: JSON.stringify([
        { name: 'Stern & Commanding' },
        { name: 'Heroic & Deeply Ambitious' },
        { name: 'Secretly Romantic', note: 'Swoons over shojo manga read aloud to her by Iruma' },
        { name: 'Fiercely Protective of Babyls' }
      ]),
      traits: JSON.stringify([
        { name: 'Tall, imposing 190 cm stature' },
        { name: 'Reddish-orange fox-like hair & ears' },
        { name: 'Golden eyes' },
        { name: 'Horned ceremonial mantle' }
      ]),
      skills: 'Hand-to-Hand Martial Arts, Student Council Administration, Inspirational Oratory',
      knownSkills: 'Romantista (King of Illusion), High-Speed Melee Combat, Disciplinary Enforcement',
      knownSpells: 'Cherusil, Defensive Wards',
      knownLanguage: 'Demonic Script (Makai-go)',
      knownMagic: 'Azazel Bloodline Magic — Romantista (boosts power proportional to self-conviction)',
      knownTech: 'Demonic Communicator (Gyphone), Student Council Disciplinary Gear',
      possessedItems: 'First Love Memories (Complete Human Manga Collection), Student Council Armband',
      possessedCurrencies: 'Demonic Credits (Gella)',
      description: `The commanding, 190 cm tall president of the Babyls Student Council and daughter of Demon Border Control chief Azazel Henri. Revered across the academy for her iron discipline, noble bearing, and Rank **Vav (6)** mastery, Ameri upholds Babyls’ highest standards while harboring a deeply guarded secret: she is utterly obsessed with human shojo manga.

Unable to read the "ancient forbidden script" of *First Love Memories*—confiscated human-world volumes passed down in the Azazel estate—Ameri recruits Iruma to read the chapters aloud in private sessions. Over time, she deduces that Iruma may actually be human, yet chooses to protect his secret and inspire him to climb higher in rank so he can stand beside her as an equal.

Her bloodline magic, **Romantista (King of Illusion)**, amplifies her physical strength in direct proportion to her self-conviction—allowing her to shatter walls, overpower rampaging magical beasts at **Walter Park**, and stand firm even against Iruma’s Wicked Phase.`,
      lastModified: 1710000000000,
      notes: 'Ranked Vav (6) among the highest-ranked students in Babyls. Briefly mentored Iruma inside the Student Council to help him discover his own ambition.',
      privateNotes: 'Genuinely in love with Iruma, though she frequently panics when trying to reconcile her stern Student Council President persona with shojo manga romance tropes.',
      spoilerNotes: 'Her father Henri confiscated human-world artifacts, which is how First Love Memories ended up in the Azazel library.',
      pairedRace: ['spc-demon'],
      pairedProfession: ['occ-babyls-student'],
      pairedCurrentLocationNew: ['loc-babyls-school'],
      allyResCharacter: ['char-iruma-suzuki'],
      leadingPoliticalLeaders: ['pol-babyls-student-council'],
      pairedBelongingPolGroup: ['pol-babyls-student-council'],
      pairedConnectionPolGroup: ['pol-thirteen-crowns'],
      pairedAllyOtherGroups: ['org-misfit-class'],
      pairedEnemyRelGroup: ['rel-six-fingers'],
      pairedBelongingMagicGroup: ['mag-bloodline-circle'],
      pairedConnectedItems: ['item-hatsukoi-memory'],
      pairedSkills: ['abl-cherusil'],
      pairedTech: ['tech-gyphone'],
      pairedEvent: ['evt-harvest-festival'],
      pairedLanguage: ['lang-makai-script', 'lang-japanese-human'],
      relatedCultures: ['cul-demonic-nobility'],
      pairedConnectedNotes: ['note-demon-king-prophecy'],
      relationalNotes: {
        'allyResCharacter:char-iruma-suzuki': 'Believes Iruma is human (or deeply special) and cherishes their secret manga reading dates.'
      },
      customAttributes: {
        'Bloodline Magic': 'Romantista (Confidence-Driven Strength)',
        'Father': 'Azazel Henri (Demon Border Control)',
        'Ambition': 'Elevate Babyls & Grow Alongside Iruma',
        'Council Authority': '95/100',
        'Secret Shojo Reader': 'true'
      },
      customAttributeTypes: {
        'Bloodline Magic': 'text',
        'Father': 'text',
        'Ambition': 'text',
        'Council Authority': 'number',
        'Secret Shojo Reader': 'boolean'
      },
      customAttributeCategories: {
        'Bloodline Magic': 'vitals',
        'Father': 'interpersonal',
        'Ambition': 'psychology',
        'Council Authority': 'affiliations',
        'Secret Shojo Reader': 'lore'
      },
      customAttributeNotes: {
        'Bloodline Magic': 'Increases physical power in proportion to her unshakeable self-conviction.',
        'Council Authority': 'Commands absolute respect across the Babyls Student Council.',
        'Secret Shojo Reader': 'Holds private reading sessions with Iruma for First Love Memories.'
      },
      coordinates: { x: 450, y: 390 }
    } as Character,
    {
      id: 'char-sullivan',
      name: 'Lord Sullivan',
      type: 'character',
      characterStatus: 'Active / Alive',
      alignment: 'Chaotic Good',
      combatRole: 'Controller',
      firstAppearance: 'Season 1, Ep 1 — Iruma-kun from Demon School',
      motivations: JSON.stringify([
        { name: 'Dote on Iruma and raise him as a proud grandson', note: 'Buys him endless clothes, snacks, and keepsakes' },
        { name: 'Honor Derkila’s legacy without claiming the throne himself', note: 'Refuses the Demon King seat out of loyalty' },
      ]),
      flawsAndFears: JSON.stringify([
        { name: 'Unapologetically spoils Iruma', note: 'Triggers diplomatic incidents over grandparental bragging' },
      ]),
      mannerisms: JSON.stringify([
        { name: 'Shifts between chibi egg-head grandpa and intimidating Archdemon', note: 'Stops time effortlessly when irritated' },
      ]),
      parentId: 'folder-char-faculty',
      tags: ['headmaster', 'thirteen-crowns', 'grandfather', 'three-greats'],
      otherNamesAndEpithets: 'Grandpa, Archdemon Sullivan, Chair-Demon',
      titles: 'Chair-Demon (Headmaster) of Babyls, One of the Three Greats, Thirteen Crowns Member, Rank Tet (9)',
      sex: 'Male',
      age: 'Centuries old (Ancient)',
      height: '160 cm (chibi) / ~210 cm (true form)',
      weight: '55 kg (unstated in chibi)',
      bloodType: 'Unknown (Archdemon)',
      mbti: 'ENFJ',
      enneagram: '2w3 so/sx',
      socionics: 'ESE',
      temperament: 'Sanguine-Choleric',
      zodiac: 'Unknown (Ancient Era)',
      birthDate: 'Unknown (Ancient Makai Era)',
      ethnicity: 'Archdemon (Makai)',
      isDead: false,
      finishedSwitch: true,
      isFinished: true,
      powerLevel: 'Rank 9 (Tet)',
      statBlockMode: 'rpg-d20',
      stats: {
        strength: '18 (+4)',
        dexterity: '18 (+4)',
        constitution: '20 (+5)',
        intelligence: '20 (+5)',
        wisdom: '20 (+5)',
        charisma: '20 (+5)'
      },
      personalityTraits: JSON.stringify([
        { name: 'Doting, Ecstatic Grandfather', note: 'Obsessed with spoiling Iruma' },
        { name: 'Goofy & Theatrical in Daily Life' },
        { name: 'Chilling Godlike Authority', note: 'As one of the Three Greats when serious' }
      ]),
      traits: JSON.stringify([
        { name: 'Small round bald demon with curved horns', note: 'Daily chibi form' },
        { name: 'Grand purple archdemon robes' },
        { name: 'Intimidating towering archdemon form' }
      ]),
      skills: 'Time Manipulation, Spatial Teleportation, Grand Barrier Magic, Dimensional Crossing',
      knownSkills: 'Chronos Freeze (Time Stop), Netherworld-Human World Gate Crossing, Ring Mana Charging',
      knownSpells: 'Cherusil, Fractal, Libera, High-Tier Spatial Wards',
      knownLanguage: 'Demonic Script (Makai-go), Human Tongue (Japanese)',
      knownMagic: 'Archdemon Time & Space Sorcery',
      knownTech: 'Babyls Aegis Ward Generators, Demonic Communicator (Gyphone)',
      possessedItems: 'Iruma Photo Album, Demon-Crest Parchment',
      possessedCurrencies: 'Vast Archdemon Treasury (Gella)',
      description: `The eccentric Chair-Demon (Headmaster) of Babyls Demon School, a member of the **Thirteen Crowns**, and one of the **Three Greats (San-ketsu)**—the three most powerful archdemons in the Netherworld. Despite possessing strength equal to Rank Yodh (10) and being the leading candidate for the vacant Demon King throne, Sullivan deliberately remains at Rank **Tet (9)** out of unwavering loyalty to his late master, **Demon King Derkila**.

Having grown envious of fellow Three Greats Levi and Belial boasting about their grandchildren, Sullivan illegally crossed into the Human World and purchased Iruma from his negligent parents. In daily life, he dotes on Iruma shamelessly in a round chibi form, showering him with clothes, gourmet feasts, and magical keepsakes. Yet when Babyls or Iruma is threatened—such as during the Walter Park crisis or Border Control’s interrogation—Sullivan reveals his towering, terrifying archdemon aura, capable of freezing time itself.`,
      lastModified: 1710000000000,
      notes: 'Deliberately remains at Rank Tet (9) despite possessing Rank Yodh (10) power, refusing the Demon King title out of devotion to Derkila. Shares an unspoken understanding with Demon Border Control chief Azazel Henri.',
      privateNotes: 'Crossed into the Human World illegally (without Border Control authorization) to adopt Iruma, and secretly hopes Iruma’s kindness and growth will make him worthy of Derkila’s legacy.',
      spoilerNotes: 'Was Derkila’s sworn attendant and closest confidant before Derkila’s disappearance.',
      pairedRace: ['spc-demon'],
      pairedProfession: ['occ-babyls-professor'],
      pairedCurrentLocationNew: ['loc-sullivan-mansion', 'loc-babyls-school'],
      relativesOfCharacter: ['char-iruma-suzuki'],
      allyResCharacter: ['char-iruma-suzuki', 'char-kallego-naberius'],
      leadingPoliticalLeaders: ['pol-thirteen-crowns'],
      pairedBelongingPolGroup: ['pol-thirteen-crowns'],
      leadingReligiousLeaders: ['rel-devotees-derkila'],
      pairedBelongingRelGroup: ['rel-devotees-derkila'],
      pairedEnemyRelGroup: ['rel-six-fingers'],
      leadingMagicalLeaders: ['mag-sullivan-circle'],
      pairedBelongingMagicGroup: ['mag-sullivan-circle'],
      pairedConnectionOtherGroups: ['org-misfit-class'],
      pairedConnectionTechGroup: ['tech-barrier-generators'],
      pairedConnectedItems: ['item-solomon-ring'],
      pairedResources: ['res-mana-crystals'],
      pairedSkills: ['abl-cherusil'],
      pairedMagic: ['mag-sullivan-circle'],
      pairedTech: ['tech-barrier-generators'],
      pairedLanguage: ['lang-makai-script', 'lang-japanese-human'],
      relatedCultures: ['cul-demonic-nobility'],
      pairedConnectedMyths: ['myth-demon-king-derkila'],
      customAttributes: {
        'Status': 'One of the Three Greats (San-ketsu)',
        'Attendant': 'Opera',
        'True Allegiance': 'Demon King Derkila',
        'Arcane Reserves': '100/100',
        'Dotage Level': 'true'
      },
      customAttributeTypes: {
        'Status': 'tag',
        'Attendant': 'text',
        'True Allegiance': 'text',
        'Arcane Reserves': 'number',
        'Dotage Level': 'boolean'
      },
      customAttributeCategories: {
        'Status': 'affiliations',
        'Attendant': 'interpersonal',
        'True Allegiance': 'lore',
        'Arcane Reserves': 'vitals',
        'Dotage Level': 'psychology'
      },
      customAttributeNotes: {
        'Attendant': 'Loyal butler and security chief of Sullivan’s estate.',
        'True Allegiance': 'Former sworn attendant to Derkila; refuses the throne out of loyalty.',
        'Arcane Reserves': 'Possesses Rank Yodh (10)-level power despite deliberately remaining at Rank Tet (9).',
        'Dotage Level': 'Buys Iruma endless wardrobes, sweets, and keepsakes.'
      },
      coordinates: { x: 260, y: 310 }
    } as Character,
    {
      id: 'char-kallego-naberius',
      name: 'Naberius Kalego',
      type: 'character',
      characterStatus: 'Active / Alive',
      alignment: 'Lawful Neutral',
      combatRole: 'Controller',
      firstAppearance: 'Season 1, Ep 2 — Familiar Summoning!',
      motivations: JSON.stringify([
        { name: 'Whip the Misfit Class into surviving, honorable demons', note: 'Strictness masks deep protective care for his students' },
        { name: 'Protect Babyls from Six Fingers infiltration', note: 'Serves as the academy’s Watchdog' },
      ]),
      flawsAndFears: JSON.stringify([
        { name: 'Bound as Iruma’s familiar for a full year', note: 'Despises his fluffy purple Eggy-sensei form' },
      ]),
      mannerisms: JSON.stringify([
        { name: 'Carries a notebook of student demerits at all times', note: 'Scowls whenever Sullivan or Opera appears' },
      ]),
      parentId: 'folder-char-faculty',
      tags: ['faculty', 'strict', 'familiar', 'naberius'],
      otherNamesAndEpithets: 'Guard Dog of Babyls, Fluffy Chick Familiar, Eggy-sensei (Mofuego)',
      titles: 'Head Teacher of Babyls, Homeroom Teacher of Misfit Class, Rank Cheth (8)',
      sex: 'Male',
      age: '32',
      height: '182 cm',
      weight: 'Unstated (Lean)',
      bloodType: 'A',
      mbti: 'ISTJ',
      enneagram: '1w9 sp/so',
      socionics: 'LSI',
      temperament: 'Melancholic',
      zodiac: 'Aquarius',
      birthDate: 'February 14',
      ethnicity: 'Naberius Noble Clan (Makai)',
      isDead: false,
      finishedSwitch: true,
      isFinished: true,
      powerLevel: 'Rank 8 (Cheth)',
      statBlockMode: 'rpg-d20',
      stats: {
        strength: '17 (+3)',
        dexterity: '17 (+3)',
        constitution: '17 (+3)',
        intelligence: '19 (+4)',
        wisdom: '18 (+4)',
        charisma: '14 (+2)'
      },
      personalityTraits: JSON.stringify([
        { name: 'Strict & Solemn' },
        { name: 'Obsessed with Discipline & Protocol' },
        { name: 'Hates Loud Noise & Chaos' },
        { name: 'Secretly Protective of Students', note: 'Risks his life to protect the Misfit Class' }
      ]),
      traits: JSON.stringify([
        { name: 'Sharp dark suit & slicked black hair' },
        { name: 'Permanent scowl' },
        { name: 'Fluffy purple winged chick familiar form', note: 'Eggy-sensei (Mofuego) when summoned by Iruma' }
      ]),
      skills: 'Cerberion Summoning, Tactical Supervision, Gardening (Cacti), Classical Music',
      knownSkills: 'Naberius Bloodline Magic: Cerberion, High-Rank Barrier Breaking, Strict Grading',
      knownSpells: 'Combat & Restraint Spells, Familiar Combat',
      knownLanguage: 'Demonic Script (Makai-go)',
      knownMagic: 'Naberius Bloodline Magic — Cerberion (Summons shadow hound Cerberus)',
      knownTech: 'Babyls Aegis Ward Generators, Demonic Communicator (Gyphone)',
      possessedItems: 'Cerberus Crest, Grading Ledger, Cactus Collection',
      possessedCurrencies: 'Demonic Credits (Gella)',
      description: `The strict, solemn chief educator of Babyls Demon School and homeroom teacher of the Misfit Class, feared across campus as the **Guard Dog of Babyls**. Holding **Rank Cheth (8)** and commanding the Naberius family’s shadow hound **Cerberion**, Kalego despises disorder, noise, and irresponsible students—yet holds himself to an unyielding code of duty.

During Iruma’s first week, Kalego’s pride suffered a catastrophic blow when Iruma accidentally used Sullivan’s demon-crest parchment during the Familiar Summoning Ritual—binding the terrifying Rank 8 demon as Iruma’s **fluffy purple winged chick familiar ("Eggy-sensei" / Mofuego)** for an entire year.

Beneath his scowling exterior and relentless demerit ledger, Kalego deeply cares for the Misfit Class. He arranges tailored special tutors for every single student ahead of the **Harvest Festival (Season 3)**, inspects their progress relentlessly, and puts his own life on the line at **Walter Park** and across Babyls to ensure his misfits survive and thrive in the Netherworld.`,
      lastModified: 1710000000000,
      notes: 'Former Babyls classmate of Opera and Balam Shichiro, where Opera relentlessly teased him during their school days. Tends a prized cactus collection and listens to classical music to unwind.',
      privateNotes: 'Despite claiming to despise the Misfit Class, Kalego personally risks his life to protect them and holds them to elite standards so they can survive Makai.',
      spoilerNotes: 'Bound to Iruma for a full year because Iruma unknowingly used Sullivan’s demon-crest summoning parchment instead of a standard familiar seal.',
      pairedRace: ['spc-demon'],
      pairedProfession: ['occ-babyls-professor'],
      pairedCurrentLocationNew: ['loc-babyls-school'],
      allyResCharacter: ['char-sullivan'],
      complicatedResCharacter: ['char-iruma-suzuki'],
      pairedLanguage: ['lang-makai-script'],
      relatedCultures: ['cul-demonic-nobility'],
      relationalNotes: {
        'complicatedResCharacter:char-iruma-suzuki': 'Homeroom teacher by day, unwilling fluffy familiar ("Eggy-sensei") whenever summoned.'
      },
      customAttributes: {
        'Bloodline Magic': 'Cerberion (Shadow Hound)',
        'Familiar Form': 'Fluffy Purple Chick (Eggy-sensei / Mofuego)',
        'Hobbies': 'Growing Cacti, Silence',
        'Strictness Rating': '98/100',
        'Bound as Iruma’s Familiar': 'true'
      },
      customAttributeTypes: {
        'Bloodline Magic': 'text',
        'Familiar Form': 'text',
        'Hobbies': 'text',
        'Strictness Rating': 'number',
        'Bound as Iruma’s Familiar': 'boolean'
      },
      customAttributeCategories: {
        'Bloodline Magic': 'vitals',
        'Familiar Form': 'vitals',
        'Hobbies': 'psychology',
        'Strictness Rating': 'affiliations',
        'Bound as Iruma’s Familiar': 'lore'
      },
      customAttributeNotes: {
        'Bloodline Magic': 'Summons a massive shadow Cerberus to patrol and subdue threats.',
        'Familiar Form': 'Forced into this form whenever summoned by Iruma’s demon-crest seal.',
        'Strictness Rating': 'Feared as the Guard Dog of Babyls, yet secretly shields the Misfits.',
        'Bound as Iruma’s Familiar': 'Accidentally bound when Iruma used Sullivan’s demon-crest parchment.'
      },
      coordinates: { x: 390, y: 380 }
    } as Character,

    // ==========================================
    // 2. WORLD: LOCATIONS (Folders & Files)
    // ==========================================
    {
      id: 'folder-loc-babyls-campus',
      name: 'Babyls Academy Grounds',
      type: 'location',
      tags: ['folder', 'babyls', 'campus'],
      isCategory: true,
      categorySwitch: true,
      categoryDescription: 'Locations within Babyls Demon School, including the main academy spires and the sealed Royal One.',
      description: 'Folder containing Babyls Demon School campus locations and sanctums.',
      lastModified: 1710000000000,
      finishedSwitch: true,
      isFinished: true
    } as Location,
    {
      id: 'folder-loc-makai-sites',
      name: 'Netherworld Landmarks & Estates',
      type: 'location',
      tags: ['folder', 'makai', 'landmarks'],
      isCategory: true,
      categorySwitch: true,
      categoryDescription: 'Major Netherworld locations outside Babyls campus, including Sullivan’s Estate and Walter Park.',
      description: 'Folder containing broader Netherworld estates, entertainment complexes, and fortresses.',
      lastModified: 1710000000000,
      finishedSwitch: true,
      isFinished: true
    } as Location,
    {
      id: 'loc-babyls-school',
      name: 'Babyls Demon School',
      type: 'location',
      governingGroupConnections: {
        political: { connectedTo: ['pol-thirteen-crowns', 'pol-babyls-student-council'] },
      },
      threatLevel: 'Guarded',
      travelAndAccess: 'Reached by demon-flight, carriage, or magical transport; strict border ward around campus',
      atmosphereNotes: JSON.stringify([
        { name: 'Towering gothic gargoyles & crimson banners', note: 'Echoes with morning bells and Battler demonstrations' },
        { name: 'Scent of sulfur, parchment & cafeteria Hell’s Kitchen dishes', note: 'Bustling with winged students between classes' },
      ]),
      governanceAndLaws: JSON.stringify([
        { name: 'Rank-based prestige (Alef 1 to Yodh 10)', note: 'Rank determines privileges, dining tiers, and battler budgets' },
        { name: 'Student Council enforcement', note: 'Disputes and rule-breaking handled by Azazel Ameri’s council' },
      ]),
      economyAndTrade: JSON.stringify([
        { name: 'Chair-Demon Sullivan’s endowment & Battler stipends', note: 'Top battlers earn massive funding at the Battler Party' },
      ]),
      subLocations: JSON.stringify([
        { name: 'Royal One', note: 'Derkila’s sealed golden chamber, now home to the Misfit Class' },
        { name: 'Magitools Research Lab', note: 'Basement workshop of Kirio and Iruma’s Battler' },
        { name: 'Execution Cannonball Arena', note: 'Indoor sports dome for dodgeball and rank exams' },
        { name: 'Teacher’s Dormitory & Lounge', note: 'Guarded by Kalego and Babyls faculty' },
      ]),
      parentId: 'folder-loc-babyls-campus',
      tags: ['academy', 'makai', 'primary', 'school'],
      otherNamesAndEpithets: 'Akuma Gakkou Babirusu, Demon School Babyls',
      locationType: 'Magical Academy',
      population: '6,666 Students & Faculty',
      size: 'Massive Floating Mountain & Gothic Castle Campus',
      creationTime: 'Era of Derkila (Centuries ago)',
      traits: 'Soaring gothic spires, flying race canyons, Colosseum, Battler towers, and subterranean chambers.',
      traditions: 'Annual Entrance Ceremony, Familiar Summoning Exam, Flying Race, Battler Party (Eve), Harvest Festival, Music Festival, and Heartbreaker Exam.',
      traditionsAndCustoms: 'Students sing the Babyls School Anthem ("Humans are food..."), earn ranks from Alef (1) to Yodh (10) over 6 years, and join student-run Battlers.',
      defenses: 'Babyls Aegis Ward Generators, faculty led by Rank 8+ professors, Chair-Demon Sullivan’s temporal wards.',
      hazards: 'Valley Guardian territory during Flying Race, carnivorous flora in the Harvest Forest, chaotic student duels.',
      notableLandmarks: 'The Royal One, Misfit Basement Classroom, Student Council Office, Central Colosseum, Owl’s Nest, Cafeteria.',
      climateNotes: 'Temperate demonic mountain climate with perpetual twilight skies and occasional mana storms.',
      description: 'The most prestigious institution of higher education in the Netherworld, educating young demons through a six-year curriculum of magic, bloodline mastery, battler research, and demonic rank elevation.',
      lastModified: 1710000000000,
      pairedCurrentCharactersNew: ['char-iruma-suzuki', 'char-asmodeus-alice', 'char-valac-clara', 'char-azazel-ameri', 'char-kallego-naberius'],
      pairedConnectedCharacter: ['char-sullivan'],
      pairedConnectedRaces: ['spc-demon', 'spc-human'],
      pairedLanguages: ['lang-makai-script'],
      pairedCurrencies: ['cur-babyls-points', 'cur-makai-gella'],
      relatedCultures: ['cul-demonic-nobility', 'cul-battler-culture'],
      connectedProfessions: ['occ-babyls-student', 'occ-babyls-professor'],
      connectedResources: ['res-mana-crystals', 'res-legendary-leaf-seed'],
      governPolitical: ['pol-babyls-student-council', 'pol-thirteen-crowns'],
      governOther: ['org-misfit-class', 'org-magitools-battler'],
      connectedMagical: ['mag-sullivan-circle'],
      connectedTech: ['tech-barrier-generators', 'tech-gyphone'],
      neighbourLocations: ['loc-royal-one', 'loc-sullivan-mansion'],
      connectedLocations: ['loc-walter-park'],
      pairedEvent: ['evt-ceremony-duel', 'evt-harvest-festival'],
      pairedConnectedMyths: ['myth-demon-king-derkila', 'myth-origin-solomon-ring'],
      customAttributes: {
        'Curriculum Length': '6 Years',
        'Headmaster (Chair-Demon)': 'Lord Sullivan',
        'Target Graduation Rank': 'Daleth (4)'
      },
      coordinates: { x: 400, y: 400 }
    } as Location,
    {
      id: 'loc-royal-one',
      name: 'The Royal One',
      type: 'location',
      threatLevel: 'Guarded',
      travelAndAccess: 'Requires unanimous faculty approval seals and Misfit Class membership',
      atmosphereNotes: JSON.stringify([
        { name: 'Cathedral-scale stained glass & gilded pillars', note: 'Warm crimson-and-gold light bathes Derkila’s throne' },
      ]),
      subLocations: JSON.stringify([
        { name: 'Derkila’s Dais & Throne', note: 'Preserved seat of the former Demon King' },
      ]),
      parentId: 'folder-loc-babyls-campus',
      tags: ['sanctum', 'derkila', 'classroom', 'throne'],
      otherNamesAndEpithets: 'Derkila’s Classroom, The Sealed Chamber',
      locationType: 'Demon King Sanctum & Classroom',
      population: '13 Students (Misfit Class 1-A / 2-A)',
      size: 'Grand Obsidian & Gilded Cathedral Hall',
      creationTime: 'Pre-Vanishing Era of Derkila',
      traits: 'Towering gilded doors, stained glass windows, massive crimson-and-gold Demon King throne, Derkila’s lingering mana signature.',
      traditions: 'Kept sealed in pristine preservation for centuries after Derkila’s disappearance; now serves as the Misfit Class’s homeroom.',
      traditionsAndCustoms: 'Only demons who earn unanimous faculty approval—or hold the Demon King’s favor—may enter.',
      defenses: 'Ancient royal seals and Babyls campus wards.',
      hazards: 'Intense residual mana pressure from Demon King Derkila.',
      notableLandmarks: 'Derkila’s Throne, Stained Glass Rose Window, Grand Balcony.',
      climateNotes: 'Still, sacred, cool indoor atmosphere illuminated by golden-amber light.',
      description: 'The legendary personal classroom of Demon King Derkila, sealed for centuries until Wicked-Phase Iruma and the Misfit Class earned every professor’s seal to reopen it.',
      lastModified: 1710000000000,
      pairedCurrentCharactersNew: ['char-iruma-suzuki', 'char-asmodeus-alice', 'char-valac-clara'],
      pairedConnectedRaces: ['spc-demon'],
      pairedLanguages: ['lang-makai-script'],
      relatedCultures: ['cul-demonic-nobility'],
      governOther: ['org-misfit-class'],
      connectedLocations: ['loc-babyls-school'],
      pairedConnectedMyths: ['myth-demon-king-derkila'],
      spoilerNotes: 'When Iruma first stepped inside and sat on Derkila’s throne, the chamber seemed to recognize him.',
      customAttributes: {
        'Former Occupant': 'Demon King Derkila',
        'Current Occupants': 'The Misfit Class (13 Students)'
      },
      coordinates: { x: 420, y: 410 }
    } as Location,
    {
      id: 'loc-walter-park',
      name: 'Walter Park & Uraboros Prison',
      type: 'location',
      threatLevel: 'Hazardous',
      travelAndAccess: 'Public amusement park above; subterranean Uraboros Prison strictly off-limits',
      atmosphereNotes: JSON.stringify([
        { name: 'Dazzling carnival lights & roaring rollercoasters', note: 'Masks the oppressive mana pressure of the prison below' },
      ]),
      subLocations: JSON.stringify([
        { name: 'Three-Beast Towers', note: 'Attraction zones attacked by the Six Fingers’ fused beasts' },
        { name: 'Uraboros Prison', note: 'Subterranean detention facility beneath the park' },
      ]),
      parentId: 'folder-loc-makai-sites',
      tags: ['amusement', 'prison', 'fortress', 'siege'],
      otherNamesAndEpithets: 'Walterland, Subterranean Prison Uraboros',
      locationType: 'Magical Theme Park & Subterranean Fortress',
      population: 'Tens of thousands of daily visitors; high-security inmates below',
      size: 'Sprawling Megaplex & Deep Underground Vaults',
      creationTime: 'Modern Makai Era',
      traits: 'Dazzling rollercoasters, monster mascot parades, and magical attractions above; high-security subterranean prison Uraboros hidden below.',
      traditions: 'Popular family and student vacation destination run by the Walter conglomerate (related to Ronove Romiere’s family).',
      traditionsAndCustoms: 'Visitors purchase Gella passes for rides while prison wardens patrol the lower strata unseen.',
      defenses: 'Multi-layered prison seals and Walter Park security golems.',
      hazards: 'Exposed to the Six Fingers’ artificial fusion beasts (Mountain Bull, Red Dragon, Carmine Rat) during the siege.',
      notableLandmarks: 'Central Ferris Wheel, Uraboros Lower Cellblock, Grand Plaza.',
      climateNotes: 'Bright, festive artificial park lighting above; damp, oppressive dungeon air below.',
      description: 'A colossal entertainment complex created by the Walter corporation, secretly housing the subterranean Uraboros Prison—targeted in a coordinated jailbreak and terror assault by the Six Fingers.',
      lastModified: 1710000000000,
      pairedConnectedCharacter: ['char-iruma-suzuki', 'char-asmodeus-alice'],
      pairedCurrencies: ['cur-makai-gella'],
      pairedLanguages: ['lang-makai-script'],
      governReligious: ['rel-six-fingers'],
      connectedLocations: ['loc-babyls-school'],
      pairedEvent: ['evt-walter-park-incident'],
      customAttributes: {
        'Owner': 'Walter Conglomerate (Romiere Family)',
        'Secret Facility': 'Uraboros Prison'
      },
      coordinates: { x: 620, y: 550 }
    } as Location,
    {
      id: 'loc-sullivan-mansion',
      name: 'Sullivan’s Estate',
      type: 'location',
      threatLevel: 'Safe',
      travelAndAccess: 'Private Archdemon estate; guarded by Opera and warded against intruders',
      atmosphereNotes: JSON.stringify([
        { name: 'Opulent manor halls filled with Iruma portraits', note: 'Smells of Opera’s exquisite tea and freshly baked pastries' },
      ]),
      parentId: 'folder-loc-makai-sites',
      tags: ['residence', 'luxury', 'sanctuary', 'mansion'],
      otherNamesAndEpithets: 'Sullivan Manor, Iruma’s Home in Makai',
      locationType: 'Grand Aristocratic Castle',
      population: 'Lord Sullivan, Opera, Suzuki Iruma, and household staff',
      size: 'Multi-tiered Palace and Expansive Grounds',
      creationTime: 'Ancient Makai Era',
      traits: 'Extravagant gilded chambers, endless banquets prepared by Opera, personal training grounds, and grand flying-carriage landing.',
      traditions: 'Daily multi-course breakfasts and dinners prepared by Opera to satisfy Iruma’s bottomless appetite.',
      traditionsAndCustoms: 'Strict protection of Iruma’s human identity within the estate walls.',
      defenses: 'Archdemon-tier spatial wards cast by Sullivan and personal security by Opera.',
      hazards: 'Minimal; occasional chaotic familiar summons or Sullivan’s over-the-top celebration fireworks.',
      notableLandmarks: 'Grand Dining Hall, Iruma’s Bedroom, Sullivan’s Study, Courtyard.',
      climateNotes: 'Serene, comfortable estate microclimate.',
      description: 'The serene and opulent residence of Archdemon Lord Sullivan where Iruma enjoys warmth, safety, and abundant food for the first time in his life.',
      lastModified: 1710000000000,
      pairedCurrentCharactersNew: ['char-iruma-suzuki', 'char-sullivan'],
      pairedConnectedRaces: ['spc-demon', 'spc-human'],
      pairedLanguages: ['lang-makai-script', 'lang-japanese-human'],
      pairedCurrencies: ['cur-makai-gella'],
      connectedTech: ['tech-gyphone'],
      connectedLocations: ['loc-babyls-school'],
      customAttributes: {
        'Head Butler / Security': 'Opera',
        'Household Motto': 'Spoil Iruma-kun Forever'
      },
      coordinates: { x: 250, y: 300 }
    } as Location,

    // ==========================================
    // 2. WORLD: EVENTS (Folders & Files)
    // ==========================================
    {
      id: 'folder-evt-year-666-667',
      name: 'Academic Years 666–667',
      type: 'event',
      tags: ['folder', 'timeline', 'babyls'],
      isCategory: true,
      categorySwitch: true,
      categoryDescription: 'Major historical incidents, duels, and festivals occurring during Iruma’s first academic years at Babyls.',
      description: 'Folder containing key chronological events from Year 666 and Year 667.',
      lastModified: 1710000000000,
      finishedSwitch: true,
      isFinished: true
    } as Event,
    {
      id: 'evt-ceremony-duel',
      name: 'Babyls Entrance Ceremony & Suplex Duel',
      type: 'event',
      catalyst: 'Sullivan swaps Asmodeus Alice’s speech for Suzuki Iruma and slips him the taboo Cherusil chant.',
      outcome: 'Iruma survives the forbidden spell, suplexes Asmodeus, and gains his eternal fealty.',
      casualtiesAndImpact: 'Zero fatalities; Asmodeus becomes Iruma’s loyal retainer and Iruma’s fame spreads overnight.',
      keyBeats: JSON.stringify([
        { name: 'Taboo Chant Recitation', note: 'Entire hall watches in shock as Iruma reads Cherusil' },
        { name: 'The German Suplex', note: 'Crisis Evasion dodges fireballs and slams Asmodeus' },
      ]),
      parentId: 'folder-evt-year-666-667',
      tags: ['ceremony', 'duel', 'turning-point', 'suplex'],
      eventType: 'Formal Academic Duel',
      startDate: 'Year 666, Spring Day 1',
      endDate: 'Year 666, Spring Day 1',
      participants: 'Entire Freshman Cohort, Sullivan, Asmodeus Alice, Suzuki Iruma',
      color: '#e11d48',
      description: 'Iruma chants Sullivan’s written taboo spell Cherusil upon the podium without stumbling, earning instant notoriety. Provoked, valedictorian Asmodeus Alice challenges Iruma to a duel; Iruma evades all fireballs and accidentally German-suplexes Asmodeus, winning his eternal loyalty.',
      lastModified: 1710000000000,
      pairedCharacter: ['char-iruma-suzuki', 'char-asmodeus-alice', 'char-sullivan'],
      pairedLocations: ['loc-babyls-school'],
      pairedRaces: ['spc-demon', 'spc-human'],
      relatedCultures: ['cul-demonic-nobility'],
      pairedSkills: ['abl-cherusil'],
      pairedSpells: ['abl-cherusil'],
      pairedConditionsPositive: ['cond-absolute-evasion'],
      spoilerNotes: 'Marks the true beginning of Iruma’s rise in Makai and the birth of his reputation as an eccentric prodigy.',
      customAttributes: {
        'Outcome': 'Iruma Victory by Accidental German Suplex',
        'Aftermath': 'Asmodeus becomes Iruma’s sworn follower'
      }
    } as Event,
    {
      id: 'evt-harvest-festival',
      name: 'The Babyls Harvest Festival (Shukakusai)',
      type: 'event',
      catalyst: 'First-year survival exam in a monster-filled jungle to claim the Legendary Leaf.',
      outcome: 'Iruma & Lied’s team claims the Legendary Leaf, earning the title of Young King.',
      casualtiesAndImpact: 'All Misfit students achieve Rank Dalet (4) or higher.',
      keyBeats: JSON.stringify([
        { name: 'Dorodoro Brothers’ Ambush', note: 'Outmaneuvered through teamwork and terrain mastery' },
        { name: 'Blooming of the Legendary Leaf', note: 'Iruma’s mana and kindness awaken the dormant seed' },
      ]),
      parentId: 'folder-evt-year-666-667',
      tags: ['exam', 'survival', 'tournament', 'young-king'],
      eventType: '66-Hour Wilderness Survival Exam',
      startDate: 'Year 667, Autumn Day 10',
      endDate: 'Year 667, Autumn Day 13',
      participants: 'All First-Year Students, Misfit Class, Six Fingers Infiltrator (Ocho)',
      color: '#eab308',
      description: 'First-year students are dropped into the treacherous Babyls jungle for 66 hours to gather rare ingredients and survival points. Guided by Bachiko’s archery training, Iruma and Shax Lied cultivate the mythical Seed of the Legendary Leaf, blooming the colossal World Tree and sharing the title of Young King.',
      lastModified: 1710000000000,
      pairedCharacter: ['char-iruma-suzuki', 'char-asmodeus-alice', 'char-valac-clara', 'char-azazel-ameri'],
      pairedLocations: ['loc-babyls-school'],
      pairedItems: ['res-legendary-leaf-seed'],
      pairedRaces: ['spc-demon', 'spc-human'],
      relatedCultures: ['cul-demonic-nobility'],
      connectedOtherGroups: ['org-misfit-class'],
      pairedSkills: ['abl-pandoroola'],
      spoilerNotes: 'Iruma earned Rank Daleth (4) by blooming the Legendary Leaf, fulfilling his Misfit Class promotion requirement.',
      customAttributes: {
        'Duration': '66 Hours',
        'Winners (Young Kings)': 'Suzuki Iruma & Shax Lied',
        'Final Points': '100,000+ (Legendary Leaf)'
      }
    } as Event,
    {
      id: 'evt-walter-park-incident',
      name: 'The Walter Park Siege',
      type: 'event',
      catalyst: 'Six Fingers operatives sabotage Uraboros Prison wards and unleash fused Magical Beasts.',
      outcome: 'Misfits, teachers, and Iruma’s awakened Pandoroola repel the siege with zero civilian deaths.',
      casualtiesAndImpact: 'Six Fingers cells exposed; Walter Park undergoes major reconstruction.',
      keyBeats: JSON.stringify([
        { name: 'Three-Beast Rampage', note: 'Merged monsters threaten park visitors' },
        { name: 'Iruma & Ali-san’s Pandoroola', note: 'Devours the fused beast’s mana core to save the park' },
      ]),
      parentId: 'folder-evt-year-666-667',
      tags: ['attack', 'terror', 'defense', 'six-fingers'],
      eventType: 'Terrorist Infiltration & Defense Battle',
      startDate: 'Year 666, Summer Break',
      endDate: 'Year 666, Summer Break',
      participants: 'The Six Fingers, Misfit Class, Babyls Teachers (Kalego, Balam, Opera), Ronove',
      color: '#7c3aed',
      description: 'The Six Fingers orchestrate a massive diversion using three giant fusion composite beasts while breaking Kiriwo Amy out of subterranean Uraboros Prison. When the fused beasts threaten to annihilate the park, Iruma steps forward with Alicred and absorbs the mountain-destroying mana flare using the Ring of Gluttony.',
      lastModified: 1710000000000,
      pairedCharacter: ['char-iruma-suzuki', 'char-asmodeus-alice', 'char-kallego-naberius'],
      pairedLocations: ['loc-walter-park'],
      pairedItems: ['item-solomon-ring'],
      connectedOtherGroups: ['org-misfit-class'],
      connectedReligious: ['rel-six-fingers'],
      spoilerNotes: 'Showcased Iruma’s Ring of Gluttony absorbing a massive destructive blast, cementing his heroism among the Misfit Class.',
      customAttributes: {
        'Instigator': 'The Six Fingers (under Baal)',
        'Objective': 'Jailbreak of Amy Kiriwo',
        'MVP': 'Suzuki Iruma (Pandora / Gluttony Absorption)'
      }
    } as Event,

    // ==========================================
    // 2. WORLD: SPECIES / RACES
    // ==========================================
    {
      id: 'spc-demon',
      name: 'Demon (Akuma)',
      type: 'species',
      dietAndMetabolism: 'Omnivorous; craves rich spices, monster meats, and mana-infused delicacies',
      habitatAndBiomes: 'Netherworld (Makai) — Volcanic plateaus, gothic cities, subterranean forests',
      socialStructure: 'Caste Society',
      lifeCycle: 'Centuries-long lifespan; wing growth and mana core maturation in adolescence',
      sensoryCapabilities: 'Heightened scent for human blood, darkvision, mana-aura perception',
      immunitiesAndResistances: 'High heat & fall resistance; healed instantly by a single drop of human blood',
      tags: ['native', 'mana', 'dominant', 'makai'],
      otherNamesAndEpithets: 'Akuma, Demonkind',
      beingType: 'Humanoid Magical Species',
      sentience: 'Full Sapience (Civilized & Hierarchical)',
      memberCount: 'Millions across the Netherworld',
      age: '150–500+ years (Archdemons live centuries)',
      ageAdult: '15–18 years',
      ageOldest: 'Lord Sullivan & Three Greats (Millennia)',
      height: '150 cm – 230+ cm (Highly varied by bloodline)',
      weight: '45 kg – 150+ kg',
      strengths: 'Internal mana cores, Bloodline Magic (inherited clan spells), bat-like flight wings, Wicked Phase combat surges, longevity.',
      weaknesses: 'Stress-induced Wicked Phase / Return to Origins regression; vulnerable to human blood’s unknown healing/binding influence.',
      traits: 'Horns, bat-like wings, spade-tipped tails (styles vary by clan), pointed ears, diverse skin/hair pigments.',
      statsList: 'High Mana Capacity, Rank-Scaled Physicality, Bloodline Affinity',
      commonNames: 'Alice, Clara, Ameri, Lied, Jazz, Sabro, Keroli, Kalego, Sullivan',
      commonFamilyNames: 'Asmodeus, Valac, Azazel, Naberius, Shax, Andro, Sabnock, Crocell, Amy',
      traditions: '13-Rank hierarchy (Alef to Yodh), Familiar Summoning, Bloodline Preservation, Battler Fraternities.',
      lastModified: 1710000000000,
      pairedCharacter: ['char-asmodeus-alice', 'char-valac-clara', 'char-azazel-ameri', 'char-sullivan', 'char-kallego-naberius'],
      pairedConnectedPlaces: ['loc-babyls-school', 'loc-sullivan-mansion', 'loc-royal-one', 'loc-walter-park'],
      relatedCultures: ['cul-demonic-nobility', 'cul-battler-culture'],
      localCurrencies: ['cur-makai-gella', 'cur-babyls-points'],
      localLanguages: ['lang-makai-script'],
      commonProfessions: ['occ-babyls-student', 'occ-babyls-professor'],
      pairedConditionsOther: ['cond-wicked-phase'],
      pairedConnectedNotes: ['note-wicked-phase', 'note-demon-king-prophecy'],
      pairedConnectedMyths: ['myth-demon-king-derkila'],
      commonInPoliticalGroups: ['pol-thirteen-crowns', 'pol-babyls-student-council'],
      commonInOtherGroups: ['org-misfit-class', 'org-magitools-battler'],
      customAttributes: {
        'Anatomy': 'Horns, Wings, Tail, Mana Core',
        'Social Metric': 'Demon Rank (1–10)'
      }
    } as Species,
    {
      id: 'spc-human',
      name: 'Human (Ningen)',
      type: 'species',
      dietAndMetabolism: 'Omnivorous; requires regular meals and sleep, no innate mana organ',
      habitatAndBiomes: 'Human World (Earth) — Urban and temperate environments',
      socialStructure: 'Cosmopolitan',
      lifeCycle: '70–100 year lifespan; rapid childhood growth without demonic rank maturation',
      sensoryCapabilities: 'Standard five senses; lacks natural mana-sight',
      immunitiesAndResistances: 'Blood heals demonic wounds instantly and accelerates plant growth in Makai',
      tags: ['mythical', 'forbidden', 'otherworld', 'earth'],
      otherNamesAndEpithets: 'Ningen, Mythical Delicacy',
      beingType: 'Extradimensional Humanoid',
      sentience: 'Full Sapience',
      memberCount: '1 known in Makai (Suzuki Iruma); Billions on Earth',
      age: '70–90 years',
      ageAdult: '18–20 years',
      ageOldest: '120+ years (Earth record)',
      height: '155 cm – 185 cm',
      weight: '45 kg – 90 kg',
      strengths: 'Human blood possesses miraculous healing power for demonkind; adaptable, resilient, immune to demonic Wicked Phase stress.',
      weaknesses: 'Zero natural internal mana; no wings, horns, or bloodline magic; hunted/coveted as legendary delicacy by traditional demons.',
      traits: 'No horns, wings, or tail; round ears; requires external magical artifacts (like the Ring of Solomon) to cast spells in Makai.',
      statsList: 'Zero Native Mana, High Survival Instinct (Iruma)',
      commonNames: 'Iruma, Haruto, Yuki, Sakura',
      commonFamilyNames: 'Suzuki, Takahashi, Sato',
      traditions: 'Human-world customs, shojo manga (*First Love Memories*), Japanese cuisine and festivals.',
      lastModified: 1710000000000,
      pairedCharacter: ['char-iruma-suzuki'],
      pairedConnectedPlaces: ['loc-sullivan-mansion', 'loc-babyls-school'],
      localLanguages: ['lang-japanese-human'],
      pairedConditionsPositive: ['cond-absolute-evasion'],
      pairedConnectedNotes: ['note-demon-king-prophecy'],
      pairedConnectedItems: ['item-hatsukoi-memory', 'item-solomon-ring'],
      spoilerNotes: 'Demon society sings the Babyls school anthem boasting about devouring humans, yet most young demons believe humans are purely mythical.',
      customAttributes: {
        'Blood Property': 'Instant Healing for Demons',
        'Legal Status in Makai': 'Strictly Restricted by Demon Border Control'
      }
    } as Species,

    // ==========================================
    // 2. WORLD: LANGUAGES
    // ==========================================
    {
      id: 'lang-makai-script',
      name: 'Demonic Script (Makai-go)',
      type: 'language',
      writingSystem: 'Runic',
      languageStatus: 'Living',
      phonologyNotes: 'Syllabic, expressive, rich in rank-based honorifics and arcane chant cadences',
      dialects: 'High Court Nobility, Babyls Academic, Underworld Street Cant',
      samplePhrases: JSON.stringify([
        { name: 'Devi-devi!', note: 'Exclamation of surprise or excitement' },
        { name: 'Cherusil', note: 'Taboo transmutation phrase — Do not fall' },
      ]),
      tags: ['official', 'runes', 'magic', 'alphabet'],
      languageFamily: ['Demonic / Makai Runic'],
      speakerCount: 'Universal across the Netherworld (Millions)',
      description: 'The universal spoken tongue and runic glyph writing system of the Netherworld, employed for spell incantations, Babyls textbooks, rank badges, and royal edicts.',
      traditions: 'Spell chants like *Cherusil* must be pronounced with absolute phonetic precision in Demonic Script, or the spell backfires violently.',
      lastModified: 1710000000000,
      pairedConnectedNotes: ['note-demon-king-prophecy'],
      pairedConnectedProfessions: ['occ-babyls-student', 'occ-babyls-professor'],
      pairedCharacter: ['char-iruma-suzuki', 'char-asmodeus-alice', 'char-valac-clara', 'char-azazel-ameri', 'char-sullivan', 'char-kallego-naberius'],
      pairedLocations: ['loc-babyls-school', 'loc-royal-one', 'loc-sullivan-mansion', 'loc-walter-park'],
      usedByRaces: ['spc-demon'],
      usedInPoliticalGroups: ['pol-thirteen-crowns', 'pol-babyls-student-council'],
      usedInOtherGroups: ['org-misfit-class', 'org-magitools-battler'],
      usedInReligiousGroups: ['rel-devotees-derkila', 'rel-six-fingers'],
      usedInMagicalGroups: ['mag-sullivan-circle', 'mag-bloodline-circle'],
      usedInTechGroups: ['sci-beastology-dept', 'sci-botany-dept'],
      spoilerNotes: 'Sullivan cast a permanent translation spell on Iruma on Day 1 so Iruma can speak and read Makai-go effortlessly.',
      customAttributes: {
        'Rank Numerals': 'Hebrew-inspired (Alef, Beth, Gimel, Daleth, He, Vav, Zain, Cheth, Tet, Yodh)',
        'Script Style': 'Angular Demonic Runes'
      }
    } as Language,
    {
      id: 'lang-japanese-human',
      name: 'Human Tongue (Japanese)',
      type: 'language',
      writingSystem: 'Syllabary',
      languageStatus: 'Secret',
      phonologyNotes: 'Mora-timed, pitch-accented; automatically translated for Iruma by Sullivan’s spell',
      dialects: 'Standard Tokyo, Kansai',
      samplePhrases: JSON.stringify([
        { name: 'Onegai shimasu!', note: 'Polite request—rarely heard in Makai' },
        { name: 'Itadakimasu!', note: 'Gratitude before meals' },
      ]),
      tags: ['human', 'secret', 'manga', 'earth'],
      languageFamily: ['Japonic (Human World)'],
      speakerCount: '1 native human in Makai (Iruma); 125M+ on Earth',
      description: 'The native spoken and written language of Suzuki Iruma. Completely unreadable to Netherworld demons—including Azazel Ameri—except through Iruma’s dramatic vocal translation of "First Love Memories".',
      traditions: 'Preserved secretly inside the Azazel household library through confiscated human-world shojo manga volumes.',
      lastModified: 1710000000000,
      pairedCharacter: ['char-iruma-suzuki', 'char-azazel-ameri', 'char-sullivan'],
      pairedLocations: ['loc-sullivan-mansion'],
      usedByRaces: ['spc-human'],
      pairedConnectedItems: ['item-hatsukoi-memory'],
      spoilerNotes: 'Ameri’s inability to read Japanese is the primary reason she recruits Iruma for private reading sessions—and suspects his human identity.',
      customAttributes: {
        'Makai Classification': 'Forbidden Ancient / Otherworld Script',
        'Known Reader': 'Suzuki Iruma'
      }
    } as Language,

    // ==========================================
    // 2. WORLD: CULTURES / ARTS
    // ==========================================
    {
      id: 'cul-demonic-nobility',
      name: 'The 13 Ranks of Demonic Nobility (Alef to Yodh)',
      type: 'culture',
      valuesAndTaboos: JSON.stringify([
        { name: 'Ambition & Rank Ascension', note: 'Higher rank commands absolute social deference' },
        { name: 'Bloodline Pride', note: 'Great houses guard their hereditary magic fiercely' },
      ]),
      cuisineAndFestivals: JSON.stringify([
        { name: 'Deviculum Banquet', note: 'Grand aristocratic gathering of the Thirteen Crowns' },
        { name: 'Battler Party', note: 'Three-day Babyls festival of club showcases and awards' },
      ]),
      fashionAndAttire: 'Tailored obsidian coats, rank insignia brooches, horned crowns',
      architectureStyle: 'Towering gothic spires, obsidian arches, stained-glass cathedrals',
      namingConventions: 'Family surname precedes given name in formal rank registries',
      ritesOfPassage: 'Familiar Summoning Ceremony and Rank Promotion Exams',
      tags: ['hierarchy', 'ranks', 'social', 'merit'],
      typeCulture: 'Meritocratic & Aristocratic Rank System',
      creationTime: 'Ancient Makai / Standardized under Derkila',
      population: 'All Demon Citizens of Makai',
      traits: '10 numbered rank badges (Alef 1 through Yodh 10) worn visibly on uniforms and cloaks; ambition and greed drive social standing.',
      traditions: 'Rank promotion ceremonies, Babyls Rank Owl placement exams, and noble house bloodline pride (13 Crowns).',
      description: 'The foundational social hierarchy of Makai, ranking demons from Rank 1 (Alef) to Rank 10 (Yodh / Demon King) based on magical power, personal ambition, and noteworthy achievements.',
      lastModified: 1710000000000,
      relatedCharacters: ['char-iruma-suzuki', 'char-asmodeus-alice', 'char-azazel-ameri', 'char-sullivan', 'char-kallego-naberius'],
      relatedRaces: ['spc-demon'],
      relatedLocations: ['loc-babyls-school', 'loc-royal-one'],
      pairedEvents: ['evt-ceremony-duel', 'evt-harvest-festival'],
      relatedProfessions: ['occ-babyls-student', 'occ-babyls-professor'],
      pairedConnectedNotes: ['note-demon-king-prophecy'],
      pairedOtherMyths: ['myth-demon-king-derkila'],
      pairedConnectedPolGroups: ['pol-thirteen-crowns', 'pol-babyls-student-council'],
      pairedConnectedMagicGroups: ['mag-bloodline-circle'],
      pairedSkills: ['abl-cherusil', 'abl-phoenix-blast'],
      pairedItems: ['item-solomon-ring'],
      spoilerNotes: 'The 13-rank system was originally shaped to cultivate a Demon King candidate worthy of Yodh (10).',
      customAttributes: {
        'Rank 1–5': 'Alef (1), Beth (2), Gimel (3), Daleth (4), He (5)',
        'Rank 6–10': 'Vav (6), Zain (7), Cheth (8), Tet (9), Yodh (10)'
      }
    } as Culture,
    {
      id: 'cul-battler-culture',
      name: 'Demonic Battler Culture (Clubs & Fraternities)',
      type: 'culture',
      valuesAndTaboos: JSON.stringify([
        { name: 'Creative Self-Expression', note: 'Students channel demonic ambition into crafts, music, and research' },
        { name: 'Fair Battler Party Competition', note: 'Sabotage during the Battler Party results in immediate expulsion' },
      ]),
      cuisineAndFestivals: JSON.stringify([
        { name: 'Battler Party Showcase', note: 'Three-day campus festival with prizes and rank boosts' },
      ]),
      fashionAndAttire: 'Club-specific armbands, lab goggles, ceremonial robes',
      architectureStyle: 'Basement workshops, multi-story club towers',
      namingConventions: 'Named after primary craft or discipline + "Battler"',
      ritesOfPassage: 'Rookie Hunt recruitment and first Battler Party presentation',
      tags: ['school', 'clubs', 'battler', 'festival'],
      typeCulture: 'Student Guild & Research Tradition',
      creationTime: 'Babyls Founding Era',
      population: 'All Babyls Students (Mandatory Participation)',
      traits: 'Student-founded clubs ("Battlers") ranging from Magical Apparatus and Evidol Studies to Broadcast and Student Council.',
      traditions: 'The annual Battler Party (Eve), where clubs showcase inventions and performances before visiting families and rank judges.',
      description: 'A cherished tradition within Babyls where students form collaborative Battlers to pursue specialized magical apparatus research, arts, broadcast journalism, or leadership.',
      lastModified: 1710000000000,
      relatedCharacters: ['char-iruma-suzuki', 'char-asmodeus-alice', 'char-valac-clara'],
      relatedRaces: ['spc-demon'],
      relatedLocations: ['loc-babyls-school'],
      relatedProfessions: ['occ-babyls-student'],
      pairedConnectedOtherGroups: ['org-magitools-battler', 'org-misfit-class'],
      customAttributes: {
        'Signature Event': 'Battler Party (Eve)',
        'Notable Club': 'Magical Apparatus Battler'
      }
    } as Culture,

    // ==========================================
    // 3. GROUPS / TEACHINGS: POLITICAL
    // ==========================================
    {
      id: 'pol-thirteen-crowns',
      name: 'The Thirteen Crowns (13-nin no Kanmuri)',
      type: 'political',
      mottoOrCreed: 'Preserve Makai’s order until the true Demon King ascends the throne.',
      uniformAndSymbols: 'Golden crown sigils and Deviculum formal regalia',
      fundingAndResources: 'Sovereign taxation, Archdemon domains, and Central Treasury',
      publicVsSecretAgenda: 'Appears unified under Sullivan & Three Greats; internally split by Baal’s hidden Return-to-Origins faction',
      entryRequirements: JSON.stringify([
        { name: 'Rank Tet (9) or Yodh (10) & unanimous Crown nomination', note: 'Reserved for the mightiest demons in the Netherworld' },
      ]),
      tags: ['government', 'rulers', 'crowns', 'council'],
      leaders: 'The Three Greats (Sullivan, Levi, Belial) & 10 Crown Lords',
      formGovernment: 'Aristocratic Council of Archdemons',
      creationTime: 'Era of Demon King Derkila',
      followerName: 'Crown Retainer / Border Patrol',
      population: '13 Paramount Demon Lords',
      followers: 'All Netherworld Institutions',
      traditions: 'Monthly Thirteen’s Dinner summits, Demon King candidate nominations, and oversight of the Thirteen Crowns laws.',
      hierarchyRanks: '• Three Greats (San-ketsu): Lord Sullivan, Lady Leviathan, Lord Belial\n• Demon Border Control: Azazel Henri\n• Noble House Heads: Asmodeus Amaryllis, Baal, Paimon, Bachiko (candidate)',
      coreTenets: '• Preserve Netherworld order in the absence of the Demon King\n• Prevent human-world contamination\n• Vet and elevate worthy Demon King candidates',
      factionAssets: '• Thirteen Crowns Summit Hall\n• Demon Border Control Division\n• Babyls Academy & Three Greats Domains',
      description: 'The supreme council of 13 paramount demon lords presiding over Netherworld governance, law, and defense in the continued absence of Demon King Derkila.',
      lastModified: 1710000000000,
      leadingCharacters: ['char-sullivan'],
      pairedBelongingCharacter: ['char-sullivan'],
      governLocations: ['loc-babyls-school'],
      connectedLocations: ['loc-sullivan-mansion'],
      localLanguages: ['lang-makai-script'],
      connectedRaces: ['spc-demon'],
      localCurrencies: ['cur-makai-gella'],
      pairedConnectedNotes: ['note-demon-king-prophecy'],
      pairedConnectedMyths: ['myth-demon-king-derkila'],
      pairedConnectedCultures: ['cul-demonic-nobility'],
      pairedEnemyReligiousGroups: ['rel-six-fingers'],
      pairedConnectedOtherGroups: ['org-misfit-class'],
      connectedEvents: ['evt-walter-park-incident', 'evt-harvest-festival'],
      pairedSkills: ['abl-cherusil'],
      pairedConnectedItems: ['item-solomon-ring'],
      pairedConnectedProfessions: ['occ-babyls-professor'],
      spoilerNotes: 'Baal sits among the Thirteen Crowns while secretly orchestrating the Six Fingers to overthrow the Three Greats.',
      customAttributes: {
        'Seat Count': '13',
        'Top Tier': 'The Three Greats (Rank Tet 9)'
      }
    } as PoliticalGroup,
    {
      id: 'pol-babyls-student-council',
      name: 'Babyls Student Council (Seitokai)',
      type: 'political',
      mottoOrCreed: 'Discipline, elegance, and unwavering authority over Babyls!',
      uniformAndSymbols: 'Crimson presidential cape and gold Student Council armbands',
      fundingAndResources: 'Priority campus budget allocated by the Chair-Demon',
      publicVsSecretAgenda: 'Enforces strict school law; President Ameri secretly guards the Demon King Prophecy and reads human manga',
      entryRequirements: JSON.stringify([
        { name: 'High academic/rank standing and Azazel Ameri’s personal vetting', note: 'Includes a rigorous trial period' },
      ]),
      tags: ['students', 'order', 'leadership', 'council'],
      leaders: 'Azazel Ameri (President)',
      formGovernment: 'Student Executive & Disciplinary Body',
      creationTime: 'Babyls Founding Era',
      headquarters: ['loc-babyls-school'],
      followerName: 'Council Officer',
      population: '~20 Elite Student Officers',
      traditions: 'Strict uniform inspections, Battler budget approvals, and festival security enforcement.',
      hierarchyRanks: '• President: Azazel Ameri (Rank Vav 6)\n• Vice President & Disciplinary Chiefs\n• Council Hall Monitors (including temporary Misfit trainees)',
      coreTenets: '• Uphold Babyls decorum and student safety\n• Enforce fair Battler regulations\n• Mediate disputes before faculty intervention',
      factionAssets: '• Student Council Chamber (Tea & Manga Archive)\n• Disciplinary Armbands & Patrol Badges',
      description: 'The elite student administrative and disciplinary organization at Babyls led by Azazel Ameri, maintaining campus order with steel resolve and noble grace.',
      lastModified: 1710000000000,
      leadingCharacters: ['char-azazel-ameri'],
      pairedBelongingCharacter: ['char-azazel-ameri'],
      connectedLocations: ['loc-babyls-school'],
      localLanguages: ['lang-makai-script'],
      connectedRaces: ['spc-demon'],
      localCurrencies: ['cur-babyls-points'],
      pairedConnectedCultures: ['cul-demonic-nobility', 'cul-battler-culture'],
      pairedAllyOtherGroups: ['org-misfit-class'],
      pairedConnectedItems: ['item-hatsukoi-memory'],
      pairedConnectedProfessions: ['occ-babyls-student'],
      spoilerNotes: 'Azazel Ameri secretly reads First Love Memories in the Student Council chamber with Iruma.',
      customAttributes: {
        'Headquarters': 'Babyls Main Tower, Council Suite',
        'Secret Vault': 'Azazel Ameri’s First Love Memories Shelf'
      }
    } as PoliticalGroup,

    // ==========================================
    // 3. GROUPS / TEACHINGS: RELIGIOUS
    // ==========================================
    {
      id: 'rel-devotees-derkila',
      name: 'Devotees of the Missing King (Derkila’s Will)',
      type: 'religious',
      mottoOrCreed: 'Wait for the one who bears Solomon’s ring and heals all demonkind.',
      uniformAndSymbols: 'Royal crimson brooches and Derkila’s wing-crest',
      fundingAndResources: 'Private Archdemon endowments and preserved royal vaults',
      publicVsSecretAgenda: 'Publicly honors Derkila’s memory; secretly watches for Iruma’s ascension',
      entryRequirements: JSON.stringify([
        { name: 'Sworn loyalty to Derkila’s legacy', note: 'Includes Sullivan and select Thirteen Crowns retainers' },
      ]),
      tags: ['tradition', 'messianic', 'royal', 'derkila'],
      leaders: 'Lord Sullivan (Keeper of Derkila’s Legacy)',
      formReligion: 'Royal Messianic Tradition',
      typeReligion: 'Prophetic & Ancestral Veneration',
      creationTime: 'Post-Vanishing Era',
      followerName: 'Loyalist / Keeper',
      population: 'Widespread across traditionalist noble houses',
      traditions: 'Preserving the Royal One untouched, honoring the Demon King Prophecy, and awaiting the bearer of Solomon’s Ring.',
      hierarchyRanks: '• High Keeper: Lord Sullivan\n• Royal One Custodians\n• Prophetic Scholars',
      coreTenets: '• No demon may usurp Derkila’s seat without fulfilling the Prophecy\n• Honor the whims and legacy of the Missing King\n• Protect the Ring of Solomon until its true master awakens',
      factionAssets: '• The Royal One Sanctum\n• Prophecy Scrolls & Obelisk Records',
      description: 'Traditionalists throughout the Netherworld who revere the memory of Demon King Derkila and patiently await the prophesied bearer of Solomon’s Ring.',
      lastModified: 1710000000000,
      leadingCharacters: ['char-sullivan'],
      localLanguages: ['lang-makai-script'],
      connectedRaces: ['spc-demon'],
      pairedConnectedMyths: ['myth-demon-king-derkila', 'myth-origin-solomon-ring'],
      pairedConnectedNotes: ['note-demon-king-prophecy'],
      pairedConnectedItems: ['item-solomon-ring'],
      pairedConnectedMagicGroups: ['mag-sullivan-circle'],
      pairedAllyPolGroups: ['pol-thirteen-crowns'],
      customAttributes: {
        'Central Relic': 'The Ring of Gluttony (Solomon’s Ring)',
        'Sacred Site': 'The Royal One'
      }
    } as Religion,
    {
      id: 'rel-six-fingers',
      name: 'The Six Fingers (Roku-shiki)',
      type: 'religious',
      mottoOrCreed: 'Return to Origins—cast aside false peace and unleash primal malice!',
      uniformAndSymbols: 'Six-fingered masks and dark cloaks',
      fundingAndResources: 'Black-market smuggling, Baal’s patronage, and Uraboros raids',
      publicVsSecretAgenda: 'Operates in the shadows as an extremist cult; secretly backed by Crown member Baal to topple the Three Greats',
      entryRequirements: JSON.stringify([
        { name: 'Awakened Return-to-Origins malice & oath to Baal', note: 'Led by Wett, Atori, Shiida, and Kirio' },
      ]),
      tags: ['cult', 'terrorist', 'chaos', 'return-to-origins'],
      leaders: 'Lord Baal (Mastermind) & Six Fingers Operatives',
      formReligion: 'Extremist Primordial Cult ("Return to Origins")',
      typeReligion: 'Terrorist Syndicate / Ideology',
      creationTime: 'Modern Makai Era',
      headquarters: ['loc-walter-park'],
      followerName: 'Finger / Originist',
      population: '6 Core Commanders + Shadow Operatives (Wett, Ocho, Hyudarin, Atori, Shiida, Maemaro)',
      traditions: 'Embracing unrestrained Wicked Phase instincts ("Return to Origins") and rejecting modern peaceful demon society.',
      hierarchyRanks: '• Shadow Patron: Lord Baal (Thirteen Crowns)\n• First–Sixth Fingers: Wett, Ocho, Hyudarin, Atori, Shiida, Maemaro\n• Collaborators: Amy Kiriwo',
      coreTenets: '• Return all demonkind to primordial chaos and destruction\n• Destroy Babyls and eliminate the Three Greats\n• Capture or exploit the human Suzuki Iruma',
      factionAssets: '• Secret Subterranean Hideouts\n• Artificial Composite Beasts\n• Mind-Altering & Mana-Suppressing Artifacts',
      description: 'Fanatical syndicate operating in the shadows of Makai under Lord Baal, striving to dismantle peace and force all demons back to their violent "Return to Origins" nature.',
      lastModified: 1710000000000,
      localLanguages: ['lang-makai-script'],
      connectedRaces: ['spc-demon'],
      pairedEnemyPolGroups: ['pol-thirteen-crowns'],
      pairedEnemyOtherGroups: ['org-misfit-class'],
      connectedLocations: ['loc-walter-park'],
      connectedEvents: ['evt-walter-park-incident', 'evt-harvest-festival'],
      spoilerNotes: 'Two of the Six Fingers (Atori and Shiida) later infiltrate Babyls as teachers during the Heartbreaker Exam.',
      customAttributes: {
        'Creed': 'Return to Origins (Ganzo-gaeri)',
        'Main Patron': 'Baal'
      }
    } as Religion,

    // ==========================================
    // 3. GROUPS / TEACHINGS: ORGANIZATIONS (Folders & Files)
    // ==========================================
    {
      id: 'folder-org-babyls-clubs',
      name: 'Babyls Classes & Battlers',
      type: 'organization',
      tags: ['folder', 'babyls', 'battlers'],
      isCategory: true,
      categorySwitch: true,
      categoryDescription: 'Student classes, divisions, and registered Battler clubs at Babyls Demon School.',
      description: 'Folder containing Babyls student organizations—the Misfit Class and the Magical Apparatus Battler.',
      lastModified: 1710000000000,
      finishedSwitch: true,
      isFinished: true
    } as Organization,
    {
      id: 'org-misfit-class',
      name: 'The Misfit Class (Abnormal Class)',
      type: 'organization',
      mottoOrCreed: 'We are the Abnormal Class—and we will all reach Rank Dalet (4) together!',
      uniformAndSymbols: 'Babyls uniform with custom crimson Royal One insignia',
      fundingAndResources: 'Allocated Royal One privileges and Sullivan’s secret backing',
      publicVsSecretAgenda: 'Seen as hopeless troublemakers; actually the most tightly knit rising stars of Babyls',
      entryRequirements: JSON.stringify([
        { name: 'Assigned by Kalego / Sullivan for anomalous entrance records', note: '13 students with eccentric or dangerous bloodlines' },
      ]),
      parentId: 'folder-org-babyls-clubs',
      tags: ['class', 'misfits', 'royal-one', 'babyls'],
      leaders: 'Naberius Kalego (Homeroom Teacher) & Suzuki Iruma (De Facto Heart)',
      groupType: 'Babyls Academy Class (Class 1-A / 2-A)',
      creationTime: 'Year 666, Spring Semester',
      headquarters: ['loc-royal-one'],
      followerName: 'Misfit',
      population: '13 Students',
      traditions: 'Occupying the Royal One, surviving Kalego’s extreme training, and reaching Rank Daleth (4) before second year.',
      hierarchyRanks: '• Homeroom Teacher: Naberius Kalego (Rank 8)\n• Student Leader / Heart: Suzuki Iruma (Rank 5)\n• Members: Asmodeus Alice, Valac Clara, Sabnock Sabro, Shax Lied, Crocell Keroli, Andro M. Jazz, Agares Picero, Caim Kamui, Ix Elizabetta, Allocer Schneider, Purson Soi, Garp Goemon',
      coreTenets: '• All 13 members must achieve Rank Daleth (4) or lose the Royal One\n• Never leave a classmate behind\n• Turn perceived abnormalities into overwhelming strengths',
      factionAssets: '• The Royal One Classroom\n• Collective Harvest & Music Festival Trophies',
      description: 'Babyls Class 1-A, consisting of 13 eccentric, rebellious, yet extraordinarily talented young demons (and one human) who earned residency in Demon King Derkila’s sacred Royal One.',
      lastModified: 1710000000000,
      leadingCharacters: ['char-iruma-suzuki', 'char-kallego-naberius'],
      pairedBelongingCharacter: ['char-iruma-suzuki', 'char-asmodeus-alice', 'char-valac-clara'],
      governLocations: ['loc-royal-one'],
      connectedLocations: ['loc-babyls-school', 'loc-royal-one'],
      connectedEvents: ['evt-harvest-festival', 'evt-walter-park-incident'],
      localLanguages: ['lang-makai-script'],
      connectedRaces: ['spc-demon', 'spc-human'],
      localCurrencies: ['cur-babyls-points'],
      pairedConnectedCultures: ['cul-demonic-nobility', 'cul-battler-culture'],
      pairedAllyPolGroups: ['pol-babyls-student-council'],
      pairedEnemyReligiousGroups: ['rel-six-fingers'],
      pairedConnectedOtherGroups: ['org-magitools-battler'],
      pairedConnectedNotes: ['note-wicked-phase'],
      pairedSkills: ['abl-pandoroola', 'abl-phoenix-blast'],
      pairedConnectedItems: ['item-solomon-ring'],
      pairedConnectedProfessions: ['occ-babyls-student'],
      pairedConditions: ['cond-wicked-phase'],
      customAttributes: {
        'Roster Size': '13 Students (11 → 13 with Purson Soi)',
        'Signature Victory': 'Lilith’s Red Carpet (Music Festival)'
      }
    } as Organization,
    {
      id: 'org-magitools-battler',
      name: 'Magical Apparatus Battler (Magitools)',
      type: 'organization',
      mottoOrCreed: 'Making magic accessible to every demon—even the weak!',
      uniformAndSymbols: 'Goggles, brass badges, and scorched lab coats',
      fundingAndResources: 'Battler Party prize stipends and salvaged magitool parts',
      publicVsSecretAgenda: 'Appears to be a quirky invention club; originally founded by Kirio to detonate Babyls',
      entryRequirements: JSON.stringify([
        { name: 'Passion for crafting magitools', note: 'Open to any rank, including Rank 1 students' },
      ]),
      parentId: 'folder-org-babyls-clubs',
      tags: ['battler', 'invention', 'research', 'club'],
      leaders: 'Suzuki Iruma (Acting President after Kiriwo)',
      groupType: 'Babyls Student Battler (Club)',
      creationTime: 'Year 665 (Founded by Amy Kiriwo)',
      headquarters: ['loc-babyls-school'],
      followerName: 'Battler Member',
      population: '3 Active Members (Iruma, Asmodeus, Clara)',
      traditions: 'Designing and testing mana-storing gadgets, fireworks, and helpful tools for low-mana demons.',
      hierarchyRanks: '• Acting President: Suzuki Iruma\n• Core Members: Asmodeus Alice, Valac Clara\n• Former President: Amy Kiriwo (Imprisoned)',
      coreTenets: '• Empower demons regardless of innate mana reserves\n• Innovate practical and festive magical devices',
      factionAssets: '• Magitools Clubroom & Workshop\n• Fireworks Mortar Prototype',
      description: 'A student club founded to innovate magical apparatus, allowing demons with low mana capacity to perform advanced magic through clever engineering.',
      lastModified: 1710000000000,
      leadingCharacters: ['char-iruma-suzuki'],
      pairedBelongingCharacter: ['char-iruma-suzuki', 'char-asmodeus-alice', 'char-valac-clara'],
      connectedLocations: ['loc-babyls-school'],
      localLanguages: ['lang-makai-script'],
      connectedRaces: ['spc-demon', 'spc-human'],
      localCurrencies: ['cur-babyls-points'],
      pairedConnectedCultures: ['cul-battler-culture'],
      pairedConnectedOtherGroups: ['org-misfit-class'],
      pairedConnectedProfessions: ['occ-babyls-student'],
      pairedConnectedResources: ['res-mana-crystals'],
      spoilerNotes: 'Originally used by Amy Kiriwo as a cover to build a mana-bomb during the Battler Party before Iruma and the Ring stopped it.',
      customAttributes: {
        'Debut Project': 'Grand Finale Fireworks',
        'Original Founder': 'Amy Kiriwo'
      }
    } as Organization,

    // ==========================================
    // 3. GROUPS / TEACHINGS: MAGIC GROUPS
    // ==========================================
    {
      id: 'mag-sullivan-circle',
      name: 'Sullivan’s Arcane Circle',
      type: 'magic',
      magicSource: 'Innate Mana',
      castingMedium: 'Verbal incantations, spatial seals, and compressed mana spheres',
      coreLawsAndRules: JSON.stringify([
        { name: 'Absolute Time & Gravity Manipulation', note: 'Requires Archdemon-tier mana reserves' },
      ]),
      costsAndBacklash: JSON.stringify([
        { name: 'Lethal mana exhaustion for lesser demons', note: 'Only Three Greats-level casters sustain prolonged dilation' },
      ]),
      signatureTechniques: JSON.stringify([
        { name: 'Temporal Freeze', note: 'Halts time around Babyls or Sullivan’s Estate' },
        { name: 'Mana Compression Sphere', note: 'Stores decades of Archdemon mana inside the Ring of Gluttony' },
      ]),
      tags: ['archmages', 'high-sorcery', 'temporal', 'three-greats'],
      leaders: 'Lord Sullivan',
      typeMagic: 'High-Tier Temporal, Spatial & Dimensional Sorcery',
      formMagic: 'Archdemon & Three Greats Arcane School',
      creationTime: 'Ancient Makai Era',
      headquarters: ['loc-sullivan-mansion', 'loc-babyls-school'],
      followerName: 'Archmage / Circle Adept',
      users: 'Lord Sullivan & Inner Retainers',
      traditions: 'Casting silent, non-verbal spells capable of halting time across entire battlefields or crossing dimensional gates.',
      description: 'The ancient esoteric circle of elder mages led by Lord Sullivan, capable of planetary-scale spatial barriers, absolute matter transfiguration, and temporal distortion.',
      lastModified: 1710000000000,
      leadingCharacters: ['char-sullivan'],
      pairedCharacter: ['char-sullivan', 'char-iruma-suzuki'],
      pairedBelongingCharacter: ['char-sullivan'],
      pairedSkills: ['abl-cherusil'],
      pairedSpells: ['abl-cherusil'],
      pairedItems: ['item-solomon-ring'],
      connectedLocations: ['loc-babyls-school', 'loc-sullivan-mansion'],
      connectedEvents: ['evt-ceremony-duel', 'evt-walter-park-incident'],
      pairedConnectedProfessions: ['occ-babyls-professor'],
      connectedRaces: ['spc-demon'],
      localLanguages: ['lang-makai-script'],
      spoilerNotes: 'Sullivan routinely pours massive amounts of his own Rank 9 mana into Iruma’s Ring of Gluttony.',
      customAttributes: {
        'Signature Feat': 'Halting Time Across Babyls Campus',
        'Mana Tier': 'Archdemon (Rank Tet 9+)'
      }
    } as Magic,
    {
      id: 'mag-bloodline-circle',
      name: 'Bloodline Magic Heritage Guild',
      type: 'magic',
      magicSource: 'Bloodline / Genetic',
      castingMedium: 'Inherited demonic crest and instinctual vocalization',
      coreLawsAndRules: JSON.stringify([
        { name: 'Strict Hereditary Inheritance', note: 'Unique to each noble house (e.g. Toy Toy, Romanticist, Cerberus)' },
      ]),
      costsAndBacklash: JSON.stringify([
        { name: 'Overuse triggers Wicked Phase stress', note: 'Requires emotional control or physical stamina' },
      ]),
      signatureTechniques: JSON.stringify([
        { name: 'Romanticist (Azazel)', note: 'Scales physical strength with self-belief' },
        { name: 'Toy Toy (Valac)', note: 'Replicates any held object infinitely' },
      ]),
      tags: ['bloodline', 'clans', 'lineage', 'kachou-fuugetsu'],
      leaders: 'Heads of the Noble Demon Clans',
      typeMagic: 'Hereditary Clan Bloodline Magic (Kakei Nouryoku)',
      formMagic: 'Innate Genetic Sorcery',
      creationTime: 'Primordial Makai Era',
      followerName: 'Bloodline Heir',
      users: 'Every Noble & Clan-Born Demon',
      traditions: 'Passing down signature clan abilities across generations—such as Valac *Toy Box*, Azazel *Romantista*, Naberius *Cerberion*, and Barbatos *Hundred-Pierce Archery*.',
      description: 'The collective noble families of Makai guarding and refining their hereditary bloodline magic across generations.',
      lastModified: 1710000000000,
      pairedCharacter: ['char-valac-clara', 'char-azazel-ameri', 'char-kallego-naberius'],
      pairedConnectedRaces: ['spc-demon'],
      localLanguages: ['lang-makai-script'],
      pairedConnectedCultures: ['cul-demonic-nobility'],
      connectedLocations: ['loc-babyls-school'],
      customAttributes: {
        'Examples': 'Toy Box (Valac), Romantista (Azazel), Cerberion (Naberius)',
        'Inheritance': 'Strict Genetic Lineage'
      }
    } as Magic,

    // ==========================================
    // 3. GROUPS / TEACHINGS: SCIENCE GROUPS
    // ==========================================
    {
      id: 'sci-beastology-dept',
      name: 'Demon World Ecology & Beastology Division',
      type: 'science',
      tags: ['ecology', 'chimeras', 'familiars', 'balam'],
      leaders: 'Balam Shichiro (Rank Cheth 8)',
      typeTech: 'Demonic Zoology & Familiar Biology',
      formTech: 'Field Ecology, Chimera Anatomy & Summoning Pact Science',
      creationTime: 'Babyls Academic Charter',
      headquarters: ['loc-babyls-school'],
      followerName: 'Beastology Researcher',
      population: 'Babyls Faculty & Research Assistants',
      traditions: 'Documenting mythical beasts, Valley Dragons, and familiar summoning anomalies using Balam’s illustrated encyclopedias.',
      description: 'Babyls research department headed by gentle gargoyle-like professor Balam Shichiro, dedicated to documenting demonic fauna, chimeric monsters, and familiar summoning pacts.',
      lastModified: 1710000000000,
      connectedLocations: ['loc-babyls-school'],
      connectedRaces: ['spc-demon'],
      localLanguages: ['lang-makai-script'],
      spoilerNotes: 'Balam Shichiro is one of the very few faculty members who knows Iruma is human, fascinated by humans as a rare "mythical creature".',
      customAttributes: {
        'Department Head': 'Balam Shichiro (Rank 8)',
        'Specialty': 'Imaginary & Mythical Creatures (including Humans)'
      }
    } as Tech,
    {
      id: 'sci-botany-dept',
      name: 'Netherworld Botanical Institute',
      type: 'science',
      tags: ['botany', 'flora', 'legendary-leaf', 'harvest'],
      leaders: 'Professor Suzy (Stolas Clan)',
      typeTech: 'Demonic Botany & Flora Cultivation',
      formTech: 'Carnivorous Plant Containment & Mythical Seed Germination',
      creationTime: 'Babyls Academic Charter',
      headquarters: ['loc-babyls-school'],
      followerName: 'Botanist',
      population: 'Babyls Botanical Faculty & Students',
      traditions: 'Cataloging hazardous carnivorous plants, Sakura-like demon blossoms, and mythical arboreal seeds throughout the Makai wilderness.',
      description: 'Scientists cataloging hazardous carnivorous flora and mythical seeds such as the Legendary Leaf across the diverse Netherworld wilderness.',
      lastModified: 1710000000000,
      connectedLocations: ['loc-babyls-school'],
      pairedConnectedResources: ['res-legendary-leaf-seed'],
      connectedRaces: ['spc-demon'],
      localLanguages: ['lang-makai-script'],
      customAttributes: {
        'Department Head': 'Stolas Suzy',
        'Famous Specimen': 'Seed of the Legendary Leaf'
      }
    } as Tech,

    // ==========================================
    // 3. GROUPS / TEACHINGS: TECHNOLOGIES
    // ==========================================
    {
      id: 'tech-gyphone',
      name: 'Demonic Communicator (Gyphone)',
      type: 'tech',
      techTier: 'Arcane-Tech',
      availability: 'Ubiquitous',
      powerSource: 'Ambient Netherworld Mana / Micro-Crystal Battery',
      inventorOrOrigin: 'Netherworld Magitool Manufacturers',
      capabilities: JSON.stringify([
        { name: 'Cross-realm voice & text messaging', note: 'Works throughout Makai’s mana-grid' },
        { name: 'Contact list, camera & rank ID sync', note: 'Standard student issue at Babyls' },
      ]),
      limitationsAndFlaws: JSON.stringify([
        { name: 'Blocked by deep subterranean wards (e.g. Uraboros Prison)', note: 'Loses signal in mana-dead zones' },
      ]),
      tags: ['communications', 'smartphone', 'gadget', 'devilnet'],
      leaders: 'Makai Magi-Tech Manufacturers',
      typeTech: 'Personal Magical Telecommunications',
      formTech: 'Mana-Powered Wireless Messaging & Devilnet Streaming',
      creationTime: 'Modern Makai Era',
      headquarters: ['loc-babyls-school'],
      followerName: 'Gyphone User',
      population: 'Widespread across Makai youth & adults',
      traditions: 'Decorating Gyphone cases with demon wings and exchanging group chats after school.',
      description: 'Magical handheld smartphones featuring tiny bat wings and demonic antennas, widely used across Makai for text messaging, Devilnet browsing, photos, and Evidol streaming.',
      lastModified: 1710000000000,
      connectedLocations: ['loc-babyls-school', 'loc-sullivan-mansion'],
      leadingCharacters: ['char-iruma-suzuki'],
      pairedCharacter: ['char-iruma-suzuki', 'char-asmodeus-alice', 'char-valac-clara'],
      connectedRaces: ['spc-demon'],
      localLanguages: ['lang-makai-script'],
      pairedConnectedProfessions: ['occ-babyls-student'],
      pairedConnectedResources: ['res-mana-crystals'],
      customAttributes: {
        'Power Source': 'User Mana / Micro Mana Crystals',
        'Network': 'Devilnet'
      }
    } as Tech,
    {
      id: 'tech-barrier-generators',
      name: 'Babyls Aegis Ward Generators',
      type: 'tech',
      techTier: 'Arcane-Tech',
      availability: 'Restricted',
      powerSource: 'High-Purity Mana Crystals & Faculty Anchors',
      inventorOrOrigin: 'Babyls Academy Security Council',
      capabilities: JSON.stringify([
        { name: 'Campus-wide kinetic & spell deflection dome', note: 'Absorbs massive aerial bombardments' },
      ]),
      limitationsAndFlaws: JSON.stringify([
        { name: 'Central core vulnerable to sabotage (Kirio’s Battler Party plot)', note: 'Overloads if detonated from within' },
      ]),
      tags: ['defense', 'wards', 'shields', 'pylons'],
      leaders: 'Babyls Campus Security & Faculty',
      typeTech: 'Arcane Perimeter Defense Grid',
      formTech: 'Crystal-Fueled Magical Barrier Pylons',
      creationTime: 'Babyls Reconstruction Era',
      headquarters: ['loc-babyls-school'],
      followerName: 'Ward Technician',
      traditions: 'Calibrated regularly by faculty before major tournaments and the Battler Party.',
      description: 'Massive arcane pylons encircling Babyls to repel wild valley beasts, contain stray student spells, and neutralize aerial intrusions.',
      lastModified: 1710000000000,
      connectedLocations: ['loc-babyls-school'],
      leadingCharacters: ['char-kallego-naberius', 'char-sullivan'],
      pairedConnectedResources: ['res-mana-crystals'],
      connectedRaces: ['spc-demon'],
      localLanguages: ['lang-makai-script'],
      connectedEvents: ['evt-walter-park-incident'],
      pairedConnectedProfessions: ['occ-babyls-professor'],
      customAttributes: {
        'Fuel': 'Mana Crystals (Madou-ishi)',
        'Coverage': 'Full Babyls Campus Perimeter'
      }
    } as Tech,

    // ==========================================
    // 4. DETAILS: SKILLS / SPELLS
    // ==========================================
    {
      id: 'abl-cherusil',
      name: 'Cherusil (Transmutation Chant)',
      type: 'ability',
      manaOrCost: 'Low–Moderate Mana (verbal)',
      damageOrEffectScale: 'Self / Held Object Transmutation',
      tags: ['spell', 'chant', 'taboo', 'entrance-ceremony'],
      typeSkill: 'Matter Transmutation / Taboo Protection',
      levelSkill: 'Taboo / Forbidden',
      spellSchool: 'Transmutation',
      spellComponents: 'V (Flawless full-stanza incantation — biting tongue triggers self-detonation)',
      castingTime: '1 Action',
      spellRange: 'Self',
      spellDuration: '24 Hours',
      traits: JSON.stringify([
        { name: 'Requires verbal component', note: 'Must be chanted flawlessly without biting one’s tongue' },
        { name: 'Absolute Falling Immunity', note: 'Prevents tripping or falling for an entire day' },
        { name: 'Causes side effects on failure', note: 'Mispronunciation violently detonates the caster’s body' }
      ]),
      statsListRequired: 'High Vocal Precision & Mana Control',
      statsListProvided: 'Complete Immunity to Falling (1 Day) / Matter Transmutation',
      traditions: 'Used by Lord Sullivan as a "safety" speech for Iruma at the Babyls Entrance Ceremony—terrifying the entire freshman cohort.',
      description: 'An ancient chant of absolute transfiguration and equilibrium. If mispronounced by even a single syllable, the caster’s body violently explodes; if cast accurately, it grants flawless balance or transfigures matter cleanly.',
      lastModified: 1710000000000,
      pairedCharacterSkills: ['char-iruma-suzuki', 'char-sullivan', 'char-asmodeus-alice'],
      pairedLocationsSkills: ['loc-babyls-school'],
      pairedRacesSkills: ['spc-demon'],
      pairedEventSpells: ['evt-ceremony-duel'],
      pairedMagicGroupsSkills: ['mag-sullivan-circle'],
      pairedPoliticalGroupsSkills: ['pol-thirteen-crowns'],
      pairedConnectedProfessions: ['occ-babyls-student', 'occ-babyls-professor'],
      relatedCultures: ['cul-demonic-nobility'],
      pairedConnectedNotes: ['note-demon-king-prophecy'],
      spoilerNotes: 'The actual Japanese chant ("Abarabobora...") is a massive tongue-twister that Iruma read fluently because he thought it was a normal greeting.',
      customAttributes: {
        'Risk': 'Self-Detonation on Mispronunciation',
        'Duration': 'Full Day (Balance Variant)'
      }
    } as Ability,
    {
      id: 'abl-pandoroola',
      name: 'Pandoroola (Bow of Gluttony)',
      type: 'ability',
      manaOrCost: 'High Ring Mana Charge',
      damageOrEffectScale: 'Piercing / Long-Range Sniping (300+ ft)',
      tags: ['archery', 'devastating', 'gluttony', 'bachiko'],
      typeSkill: 'Concentrated Mana Arrow (100 Shots 100 Hits)',
      levelSkill: 'High Tier (Mastered under Bachiko)',
      spellSchool: 'Evocation',
      spellComponents: 'S, M (Barbatos Crimson Feather & Ring of Gluttony mana)',
      castingTime: '1 Action',
      spellRange: '300 ft',
      spellDuration: 'Instantaneous',
      traits: JSON.stringify([
        { name: 'Spectral Black-Gold Bow', note: 'Manifests a feathered bow fed by the Ring of Gluttony' },
        { name: 'Scales with caster level', note: 'Output scales directly with Iruma’s Rank & stored mana' },
        { name: 'Pinpoint Long-Range Precision', note: '100 Shots, 100 Hits Barbatos clan archery doctrine' }
      ]),
      statsListRequired: 'DEX 18+, Intense Concentration, Ring of Gluttony Mana',
      statsListProvided: 'Long-Range Piercing & AoE Mana Discharge',
      traditions: 'Rooted in the Barbatos clan’s "100 Shots, 100 Hits" archery mastery, adapted to Iruma’s Ring of Gluttony.',
      description: 'Iruma’s signature archery technique taught by Barbatos Bachiko prior to the Harvest Festival. Fires a concentrated black-gold arrow of devouring energy from his manifested magical bow.',
      lastModified: 1710000000000,
      pairedCharacterSkills: ['char-iruma-suzuki'],
      pairedLocationsSkills: ['loc-babyls-school'],
      pairedEventSkills: ['evt-harvest-festival'],
      pairedItemsUsing: ['item-solomon-ring'],
      pairedItemsCommon: ['item-solomon-ring'],
      pairedConnectedProfessions: ['occ-babyls-student'],
      pairedOtherGroupsSkills: ['org-misfit-class'],
      pairedResourcesRequire: ['res-mana-crystals'],
      customAttributes: {
        'Teacher': 'Barbatos Bachiko',
        'Trigger Feather': 'Barbatos Crimson Feather'
      }
    } as Ability,
    {
      id: 'abl-phoenix-blast',
      name: 'Fire Magic: Phoenix Lance',
      type: 'ability',
      manaOrCost: 'Moderate–High Fire Mana',
      damageOrEffectScale: 'Single-Target / Cone Incineration (Rank 4+)',
      tags: ['flame', 'asmodeus', 'nobility', 'pyrokinesis'],
      typeSkill: 'Elemental Pyrokinesis',
      levelSkill: 'Advanced',
      spellSchool: 'Evocation',
      spellComponents: 'V, S (Demonic fire mana projection)',
      castingTime: '1 Action',
      spellRange: '120 ft',
      spellDuration: 'Instantaneous',
      traits: JSON.stringify([
        { name: 'High-Temperature Crimson/Blue Flame', note: 'Shaped into piercing lances or phoenix wings' },
        { name: 'Requires line of sight', note: 'Precision trajectory honed for noble duels' }
      ]),
      statsListRequired: 'INT 15+, High Fire Mana Affinity',
      statsListProvided: 'High Single-Target & Area Incineration',
      traditions: 'Signature offensive spell mastered by Asmodeus Alice to uphold his family’s dignity without invoking his secret bloodline magic.',
      description: 'Asmodeus Alice’s signature high-velocity flame lance, incinerating targets with pinpoint aristocratic grace.',
      lastModified: 1710000000000,
      pairedCharacterSkills: ['char-asmodeus-alice'],
      pairedLocationsSkills: ['loc-babyls-school', 'loc-walter-park'],
      pairedRacesSkills: ['spc-demon'],
      pairedConnectedProfessions: ['occ-babyls-student'],
      customAttributes: {
        'Element': 'Fire',
        'Primary Wielder': 'Asmodeus Alice'
      }
    } as Ability,

    // ==========================================
    // 4. DETAILS: ITEMS
    // ==========================================
    {
      id: 'item-solomon-ring',
      name: 'The Ring of Gluttony (Solomon’s Ring)',
      type: 'item',
      itemOrigin: 'Relic',
      weightAndSize: '0.1 lbs — Self-sizing golden band',
      tags: ['relic', 'ring', 'gluttony', 'alicred'],
      itemRarity: 'Artifact',
      itemType: 'Ring',
      attunementRequired: true,
      attunementNotes: 'Chooses its bearer during the Babyls Ranking Owl test; binds to the wearer’s right ring finger and evolves as their Demon Rank increases.',
      features: JSON.stringify([
        { name: 'Sentient', note: 'Houses the shadow mana avatar Alicred (Ali-san)' },
        { name: 'Absorbs spells', note: 'Voraciously devours ambient or hostile magic to store mana' },
        { name: 'Grows stronger with use', note: 'Evolves in form and intelligence with the wearer’s Demon Rank' },
        { name: 'Bound to bearer', note: 'Cannot be removed by ordinary means once attuned' }
      ]),
      priceInCurrencies: 'Priceless (Unique Mythic Relic)',
      traditions: 'Legend says it chooses only the prophesied Demon King from another realm.',
      statsListRequired: 'None (Chooses Bearer); Feeds on Stored Mana',
      statsList: 'Grants Full Spellcasting to Mana-less Humans; Absorbs Enemy Attacks; Induces Artificial Wicked Phase',
      description: 'Legendary golden ring discovered by Iruma in the Owl’s nest during the ranking placement exam. Feeds voraciously on ambient or gifted mana and discharges it in versatile spell forms—later awakening the playful, loyal shadow avatar Alicred.',
      lastModified: 1710000000000,
      pairedConnectedCharacter: ['char-iruma-suzuki'],
      pairedConnectedLocations: ['loc-babyls-school', 'loc-walter-park'],
      pairedSkillsUsing: ['abl-pandoroola', 'abl-cherusil'],
      pairedSkillsCommon: ['abl-pandoroola', 'abl-cherusil'],
      pairedMagic: ['mag-sullivan-circle'],
      pairedConnectedMagicGroups: ['mag-sullivan-circle'],
      pairedConnectedPolGroups: ['pol-thirteen-crowns'],
      pairedConnectedRelGroups: ['rel-devotees-derkila'],
      pairedConnectedOtherGroups: ['org-misfit-class'],
      pairedConnectedRaces: ['spc-human', 'spc-demon'],
      pairedConnectedProfessions: ['occ-babyls-student'],
      pairedEvents: ['evt-walter-park-incident'],
      pairedMyths: ['myth-origin-solomon-ring', 'myth-demon-king-derkila'],
      pairedConnectedNotes: ['note-demon-king-prophecy'],
      pairedConditionsOther: ['cond-wicked-phase'],
      spoilerNotes: 'Alicred ("Ali-san") is an anagram of Derkila and grows more humanoid as Iruma’s demon rank rises.',
      customAttributes: {
        'Sentient Avatar': 'Alicred (Ali-san)',
        'Worn On': 'Right Ring Finger'
      }
    } as Item,
    {
      id: 'item-hatsukoi-memory',
      name: 'First Love Memories (Hatsukoi Memory)',
      type: 'item',
      itemOrigin: 'Manufactured',
      weightAndSize: '0.5 lbs per volume — Pocket manga tankōbon',
      tags: ['manga', 'sacred-text', 'romance', 'azazel'],
      itemRarity: 'Unique',
      itemType: 'Book / Tome',
      attunementRequired: false,
      features: JSON.stringify([
        { name: 'Human World Shojo Manga', note: 'Multi-volume series inherited by the Azazel household' },
        { name: 'Treated as Sacred Scripture', note: 'Believed by Ameri to contain ancient wisdom on love and leadership' },
        { name: 'Requires Japanese Literacy', note: 'Only readable by humans or those taught by Iruma' }
      ]),
      priceInCurrencies: '440 Yen (Human World) / Priceless Contraband (Makai)',
      traditions: 'Read aloud by Iruma to Azazel Ameri in the Student Council room as "sacred scripture interpretation".',
      statsListRequired: 'Japanese Literacy',
      statsList: 'Inspires Romantic Conviction (+Romantista Synergy for Ameri)',
      description: 'Cherished long-running romantic shojo manga from the human world—ironically illustrated by Iruma himself back when he worked odd jobs on Earth—that Ameri believes to be ancient texts of love and leadership.',
      lastModified: 1710000000000,
      pairedConnectedCharacter: ['char-azazel-ameri', 'char-iruma-suzuki'],
      pairedConnectedLocations: ['loc-babyls-school'],
      pairedConnectedPolGroups: ['pol-babyls-student-council'],
      pairedConnectedRaces: ['spc-human'],
      relatedCultures: ['cul-demonic-nobility'],
      pairedCurrencies: ['cur-makai-gella'],
      spoilerNotes: 'Iruma literally worked as an assistant on *First Love Memories* in Japan, which is why he knows every plot twist and sound effect.',
      customAttributes: {
        'Genre': 'Human Shojo Romance Manga',
        'Makai Status': 'Azazel Family Secret Heirloom'
      }
    } as Item,

    // ==========================================
    // 4. DETAILS: OCCUPATIONS
    // ==========================================
    {
      id: 'occ-babyls-student',
      name: 'Babyls Academy Student',
      type: 'occupation',
      entryRequirements: 'Entrance Exam, Familiar Summoning, and Rank Alef (1) placement',
      compensationAndPerks: 'Access to Battler funding, cafeteria specials, and rank-tiered dorms',
      authorityAndJurisdiction: 'Student Council members enforce campus bylaws; Rank 4+ earn Royal One prestige',
      rankTiers: JSON.stringify([
        { name: 'Alef (1) — Beth (2)', note: 'Freshman initiate' },
        { name: 'Gimel (3) — Dalet (4)', note: 'Rising Battler & Misfit standard' },
        { name: 'He (5) — Vav (6)', note: 'Upperclassman & Student Council elite' },
      ]),
      dailyDuties: JSON.stringify([
        { name: 'Attend demonic history, magic, and familiar classes', note: '6-year curriculum' },
        { name: 'Participate in Battler activities & rank exams', note: 'Harvest Festival, Music Festival' },
      ]),
      tags: ['student', 'academic', 'apprentice', 'ranks'],
      titles: 'Freshman (1st Year), Upperclassman, Student Council Officer, Battler Member',
      features: 'Wears the iconic Babyls uniform with their current Rank Badge (Alef through Yodh) pinned to the collar.',
      professionType: 'Magical Academy Pupil',
      statsList: 'Rank Progression (Alef 1 → Daleth 4+ by Graduation)',
      pairedUsedSkills: 'Familiar Summoning, Flying, Bloodline Magic, Battler Craft',
      pairedUsedItems: 'Gyphone, Textbooks, Rank Badge',
      traditions: 'Attending morning assembly, surviving Kalego’s pop quizzes, and competing in the Harvest and Music Festivals.',
      lastModified: 1710000000000,
      pairedCharacter: ['char-iruma-suzuki', 'char-asmodeus-alice', 'char-valac-clara', 'char-azazel-ameri'],
      commonRaces: ['spc-demon'],
      relatedCultures: ['cul-demonic-nobility', 'cul-battler-culture'],
      connectedLocations: ['loc-babyls-school', 'loc-royal-one'],
      localLanguages: ['lang-makai-script'],
      pairedConnectedPolGroups: ['pol-babyls-student-council'],
      pairedConnectedOtherGroups: ['org-misfit-class', 'org-magitools-battler'],
      pairedConnectedMagicGroups: ['mag-bloodline-circle'],
      pairedConnectedTechGroups: ['tech-gyphone'],
      pairedConnectedSkills: ['abl-cherusil', 'abl-pandoroola', 'abl-phoenix-blast'],
      pairedConnectedItems: ['item-solomon-ring', 'item-hatsukoi-memory'],
      relatedProfessions: ['occ-babyls-professor'],
      customAttributes: {
        'Graduation Requirement': 'Rank Daleth (4)',
        'Uniform': 'Dark Navy / Crimson-Trimmed Babyls Blazer'
      }
    } as Occupation,
    {
      id: 'occ-babyls-professor',
      name: 'Babyls Faculty Professor',
      type: 'occupation',
      entryRequirements: 'Minimum Rank Chet (8) or specialized Archdemon endorsement',
      compensationAndPerks: 'Academy tenure, research lab access, and Thirteen Crowns liaison authority',
      authorityAndJurisdiction: 'Full disciplinary authority over Babyls students and exam grading',
      rankTiers: JSON.stringify([
        { name: 'Department Instructor', note: 'Teaches core magic, botany, or combat' },
        { name: 'Babyls Watchdog (Kalego)', note: 'Head of campus security and Misfit homeroom' },
      ]),
      tags: ['faculty', 'educator', 'high-rank', 'teachers'],
      titles: 'Chair-Demon (Headmaster), Head Teacher, Homeroom Supervisor, Specialist Instructor',
      features: 'High-ranking demons (typically Rank Cheth 8 or above) entrusted with training and protecting Babyls students.',
      professionType: 'Elite Magical Educator',
      statsList: 'Rank Cheth (8)+, Combat & Barrier Mastery',
      pairedUsedSkills: 'High-Tier Combat Magic, Barrier Deployment, Exam Supervision',
      pairedUsedItems: 'Faculty Seals, Grading Ledgers',
      traditions: 'Awarding faculty approval seals, supervising the Harvest Festival, and acting as "hunters" during the Heartbreaker Exam.',
      lastModified: 1710000000000,
      pairedCharacter: ['char-kallego-naberius', 'char-sullivan'],
      commonRaces: ['spc-demon'],
      relatedCultures: ['cul-demonic-nobility'],
      connectedLocations: ['loc-babyls-school'],
      localLanguages: ['lang-makai-script'],
      pairedConnectedPolGroups: ['pol-thirteen-crowns'],
      customAttributes: {
        'Minimum Typical Rank': 'Zain (7) – Cheth (8)',
        'Notable Faculty': 'Kalego, Balam, Robin, Dali, Opera (later)'
      }
    } as Occupation,

    // ==========================================
    // 4. DETAILS: CONDITIONS
    // ==========================================
    {
      id: 'cond-wicked-phase',
      name: 'Wicked Phase (Evil Cycle State)',
      type: 'condition',
      severityTier: 'Transformative',
      onsetAndTrigger: 'Accumulated demonic stress, mana pressure, or Ali-san’s artificial ring resonance',
      cureOrCountermeasure: 'Venting malice safely via competition, combat, or expiration of stress cycle',
      symptoms: JSON.stringify([
        { name: 'Black-tinted aura & piercing gaze', note: 'Radiates overwhelming sovereign charisma' },
        { name: 'Amplified mana output & lowered inhibition', note: 'Eliminates hesitation in battle or negotiation' },
      ]),
      tags: ['instinct', 'charismatic', 'aggressive', 'akudoki'],
      conditionType: 'Biological / Mana State',
      features: 'Darkened eyes, sharp predatory posture, amplified magic output, and fearless, magnetic swagger.',
      duration: 'Typically 2–4 days (until accumulated stress is vented)',
      meansOfAttaining: 'Natural accumulation of demonic stress; or artificial induction via the Ring of Gluttony (for Iruma).',
      meansOfRemoving: 'Waiting out the stress cycle through destructive/productive release, or deactivating Alicred’s spell.',
      statsListRequired: 'CHA +4, Spell Potency Surge, Reduced Inhibition',
      traditions: 'Babyls monitors students during Wicked Phases to prevent accidental destruction of school property.',
      description: 'Temporary transformation brought by intense demonic stress release, inverting a demon’s normal manners into ruthless, magnetic swagger—or in Iruma’s case, awakening his confident "Irumean" persona.',
      lastModified: 1710000000000,
      pairedConnectedCharacter: ['char-iruma-suzuki'],
      pairedCharactersOther: ['char-iruma-suzuki'],
      pairedRacesOther: ['spc-demon'],
      pairedOtherGroups: ['org-misfit-class'],
      pairedItemsOther: ['item-solomon-ring'],
      pairedConnectedNotes: ['note-wicked-phase'],
      spoilerNotes: 'Iruma’s artificial Wicked Phase allowed him to unite the Misfit Class and claim the Royal One.',
      customAttributes: {
        'Iruma Persona': 'Irumean',
        'Visual Cue': 'Blackened Clothing / Sharp Gaze'
      }
    } as Condition,
    {
      id: 'cond-absolute-evasion',
      name: 'Overwhelming Crisis Evasion Reflex',
      type: 'condition',
      severityTier: 'Beneficial',
      onsetAndTrigger: 'Subconscious activation whenever physical danger approaches Suzuki Iruma',
      cureOrCountermeasure: 'None — permanent survival instinct forged by years of absurdity',
      symptoms: JSON.stringify([
        { name: 'Zero-latency dodging of lethal attacks', note: 'Evades fireballs, arrows, and falling debris effortlessly' },
      ]),
      tags: ['boon', 'survival', 'reflex', 'passive'],
      conditionType: 'Innate Survival Boon',
      features: 'Instantaneous, unconscious full-body dodging of incoming fireballs, falling boulders, spears, and surprise attacks.',
      duration: 'Permanent Passive Reflex',
      meansOfAttaining: 'Forged by surviving 14 years of absurd mortal perils (bears, falling buildings, tuna fishing boats) under negligent parents.',
      meansOfRemoving: 'Cannot be removed; occasionally bypassed only if Iruma voluntarily leaps into danger to save someone.',
      statsListRequired: 'DEX / Reflex Maxed (100% Evasion against hostile intent)',
      traditions: 'Mistaken by Makai demons for an ultra-rare, unstoppable spatial bloodline magic.',
      description: 'Extraordinary defensive reflex born from surviving endless mortal peril throughout childhood, allowing Iruma’s body to reactively dodge virtually all oncoming physical and magical threats.',
      lastModified: 1710000000000,
      pairedConnectedCharacter: ['char-iruma-suzuki'],
      pairedCharactersPositive: ['char-iruma-suzuki'],
      pairedEventsPositive: ['evt-ceremony-duel'],
      pairedRacesPositive: ['spc-human'],
      customAttributes: {
        'Origin': 'Human World Survival Childhood',
        'Weakness': 'Triggered only by danger (won’t dodge harmless hugs from Clara)'
      }
    } as Condition,

    // ==========================================
    // 4. DETAILS: RESOURCES / MATERIALS
    // ==========================================
    {
      id: 'res-mana-crystals',
      name: 'Mana Crystals (Madou-ishi)',
      type: 'resource',
      harvestMethod: 'Deep subterranean mining in Makai volcanic veins',
      refinementProcess: 'Cut, attuned, and sealed into magitool housings by apparatus craftsmen',
      volatilityOrShelfLife: 'Stable when intact; explodes violently if overcharged or cracked',
      substitutes: 'Direct demon mana infusion (far more exhausting)',
      tags: ['mineral', 'mana', 'fuel', 'crystal'],
      resourceType: 'Arcane Mineral / Energy Crystal',
      features: 'Luminescent violet-blue gemstone nodes capable of storing, amplifying, and discharging demonic mana.',
      priceCurrencies: '50–5,000 Gella depending on purity & carat',
      density: 'High Crystalline Density (~3.2 g/cm³ equivalent)',
      hardness: 'Hard (Mohs 7–8)',
      biomeType: 'Volcanic Fissures & Deep Makai Caverns',
      rarity: 'Common (Low-grade) to Rare (Archdemon-grade)',
      otherStats: 'Conducts raw demonic mana; powers Magitools and Aegis Ward pylons.',
      traditions: 'Mined across Makai and refined for both civilian Gyphones and Babyls defense barriers.',
      description: 'Luminescent gemstone nodes mined from the volcanic fissures of Makai, utilized to charge magical apparatus, power ward pylons, and stabilize teleportation circles.',
      lastModified: 1710000000000,
      connectedLocations: ['loc-babyls-school'],
      pairedConnectedTechGroups: ['tech-barrier-generators', 'tech-gyphone'],
      pairedConnectedOtherGroups: ['org-magitools-battler'],
      usedProfessions: ['occ-babyls-student', 'occ-babyls-professor'],
      customAttributes: {
        'Primary Use': 'Fuel for Magitools & Barrier Wards'
      }
    } as Resource,
    {
      id: 'res-legendary-leaf-seed',
      name: 'Seed of the Legendary Leaf',
      type: 'resource',
      harvestMethod: 'Won during the Babyls Harvest Festival by combining two rare relics (Seed of Beginning & Jar of End)',
      refinementProcess: 'Nurtured with massive mana and a single drop of human blood to bloom',
      volatilityOrShelfLife: 'Dormant for centuries until exposed to Derkila-resonant mana',
      substitutes: 'None — unique botanical relic of the Harvest Festival',
      tags: ['botany', 'mythical', 'seed', 'harvest-festival'],
      resourceType: 'Mythical Botanical Seed',
      features: 'Glowing golden-emerald seed that requires the dual combination of the Vase of Plenty and genuine selfless devotion to bloom.',
      priceCurrencies: 'Priceless (100,000 Harvest Points)',
      density: 'Light Organic Seed',
      hardness: 'Resilient Shell',
      biomeType: 'Deep Babyls Harvest Forest',
      rarity: 'Mythical (Bloomed once in centuries)',
      otherStats: 'Blooms into a colossal World Tree visible across the entire Netherworld.',
      traditions: 'Unbloomed for centuries during the Harvest Festival until Suzuki Iruma and Shax Lied successfully nurtured it.',
      description: 'Mythical botanical seed buried deep within the Babyls forest, blooming into the colossal World Tree when nourished with the Vase of Plenty and genuine affection.',
      lastModified: 1710000000000,
      connectedLocations: ['loc-babyls-school'],
      pairedCharacter: ['char-iruma-suzuki'],
      pairedConnectedNotes: ['note-demon-king-prophecy'],
      pairedConnectedTechGroups: ['sci-botany-dept'],
      spoilerNotes: 'Its bloom emitted Derkila’s unmistakable mana signature across the sky, stunning even the Thirteen Crowns.',
      customAttributes: {
        'Harvest Value': '100,000 Points',
        'Co-Harvesters': 'Suzuki Iruma & Shax Lied'
      }
    } as Resource,

    // ==========================================
    // 4. DETAILS: CURRENCIES
    // ==========================================
    {
      id: 'cur-makai-gella',
      name: 'Demonic Credits (Gella)',
      type: 'currency',
      backingAndValue: 'Backed by Thirteen Crowns treasury & mana-crystal reserves',
      issuingAuthority: 'Central Netherworld Mint',
      counterfeitProtection: 'Embedded demonic crest watermark & rank-verified ledger seals',
      denominations: JSON.stringify([
        { name: '1 Gold Gella = 100 Silver Gella', note: 'Standard everyday transaction unit' },
        { name: '10,000 Gella Note', note: 'Used for noble estates and high-end magitools' },
      ]),
      tags: ['money', 'coins', 'economy', 'gella'],
      traits: 'Gold-embossed demonic coins and notes stamped with winged crest insignia; standard legal tender across Makai.',
      priceCurrencies: '1 Gella ≈ ~100 JPY purchasing power equivalent in everyday Makai goods',
      madeFromResources: 'Makai Gold Alloy & Anti-Counterfeit Mana Ink',
      description: 'The standard gold-embossed currency circulating across the entire Netherworld economy, used for shopping, Walter Park passes, and noble trade.',
      lastModified: 1710000000000,
      pairedLocations: ['loc-walter-park', 'loc-babyls-school', 'loc-sullivan-mansion'],
      usedByRaces: ['spc-demon'],
      usedInPoliticalGroups: ['pol-thirteen-crowns'],
      pairedItems: ['item-hatsukoi-memory'],
      spoilerNotes: 'Sullivan lavishes Iruma with virtually unlimited Gella allowances for shopping, Walter Park, and treats.',
      customAttributes: {
        'Symbol': 'Gella (G)',
        'Issuer': 'Netherworld Treasury'
      }
    } as Currency,
    {
      id: 'cur-babyls-points',
      name: 'Babyls Merit Points (CP)',
      type: 'currency',
      backingAndValue: 'Backed by Babyls Academy administration; exchangeable for cafeteria feasts and Battler gear',
      issuingAuthority: 'Babyls Faculty & Student Council',
      counterfeitProtection: 'Tracked via official student rank cards and faculty seals',
      denominations: JSON.stringify([
        { name: '100 CP = Standard Cafeteria Feast', note: 'Earned via exams, chores, and Battler wins' },
        { name: '10,000 CP = Major Battler Budget', note: 'Awarded to top Battler Party winners' },
      ]),
      tags: ['academic', 'points', 'tokens', 'cafeteria'],
      traits: 'Digital/badge-tracked school credits earned via exams, Battler performance, and exemplary conduct.',
      priceCurrencies: 'Non-convertible campus script (10 CP buys a hearty Babyls cafeteria meal)',
      madeFromResources: 'Tracked via Babyls Student Rank Badges',
      description: 'Official Babyls Academy student currency awarded for academic excellence, battler rankings, and festival victories, redeemable at the Babyls cafeteria and campus supply store.',
      lastModified: 1710000000000,
      pairedLocations: ['loc-babyls-school'],
      usedByRaces: ['spc-demon'],
      usedInPoliticalGroups: ['pol-babyls-student-council'],
      usedInOtherGroups: ['org-misfit-class', 'org-magitools-battler'],
      spoilerNotes: 'Students frequently gamble or wager small amounts of CP—or trade them for rare cafeteria specials.',
      customAttributes: {
        'Redeemable At': 'Babyls Cafeteria & School Store',
        'Managed By': 'Babyls Administration & Student Council'
      }
    } as Currency
  ]
};

/**
 * Refreshes the 6 showcase characters inside an already-persisted Mairimashita! Iruma-kun realm
 * if they predate the anime-only typology & rich biography enrichment, while preserving any
 * user-uploaded portraits (`imageUri`) and map coordinates.
 */
export function syncMairimashitaShowcaseCharacters(world: WorldData): WorldData {
  if (!world || world.id !== mairimashitaWorld.id || !Array.isArray(world.entities)) {
    return world;
  }

  const canonicalChars = new Map(
    mairimashitaWorld.entities
      .filter((e) => e.type === 'character' && e.id.startsWith('char-'))
      .map((e) => [e.id, e])
  );

  let changed = false;
  const nextEntities = world.entities.map((existing) => {
    const canonical = canonicalChars.get(existing.id);
    if (!canonical) return existing;

    const existingAny = existing as any;
    const needsSync =
      !existingAny.mbti ||
      !existing.customAttributeCategories ||
      (existing.description || '').length < 500;

    if (!needsSync) return existing;

    changed = true;
    return {
      ...canonical,
      imageUri: existing.imageUri || canonical.imageUri,
      coordinates: existing.coordinates || canonical.coordinates,
    };
  });

  return changed ? { ...world, entities: nextEntities } : world;
}
