import { CharacterLoreProfile, TimelineEra } from '../types/chronicle';

export const warcraftForeverTimeline: TimelineEra[] = [
  {
    id: 'era-1-cosmos',
    eraNumber: 'Era I',
    title: 'Cosmic Genesis & The Ordering of Azeroth',
    timeframe: 'Primordial Cosmos',
    summaryParagraphs: [
      'Before mortal history began, the collision between [[holy_light]] and [[void]] forged the Great Dark Beyond and the chaotic Twisting Nether. From coalescing worlds emerged the [[titan_pantheon]]—godlike shapers of arcane order.',
      'Upon discovering Azeroth and its nascent world-soul, the Titans beheld the [[black_empire]] of the [[void]]—four Old Gods enslaving primordial Elemental Lords. Raising Titan-forged Keepers, the Pantheon shattered the empire, imprisoned the Old Gods deep underground, and anchored Azeroth\'s arcane lifeblood into the [[well_of_eternity]].',
    ],
    // Strictly omitted: No Humans or Paladins existed during Cosmic Genesis.
  },
  {
    id: 'era-2-ancients',
    eraNumber: 'Era II',
    title: 'The War of the Ancients & The Great Sundering',
    timeframe: '~10,000 Years Before the Dark Portal (BDP)',
    summaryParagraphs: [
      'Reckless arcane indulgence by [[azshara]] and the Highborne drew the dread gaze of [[sargeras]] and his [[burning_legion]]. Demons poured into ancient Kalimdor until Night Elves, Tauren, Earthen, Wild Gods, and Dragons shattered the invasion.',
      'The catastrophic implosion of the [[well_of_eternity]] triggered the Great Sundering, splitting Azeroth into Kalimdor, the Eastern Kingdoms, and the frozen northern wastes of Northrend.',
    ],
    // Strictly omitted: Humans were not yet formed and Paladins did not yet exist.
  },
  {
    id: 'era-3-arathor',
    eraNumber: 'Era III',
    title: 'The Curse of Flesh & Rise of the Seven Human Kingdoms',
    timeframe: '~15,000–1,200 BDP',
    summaryParagraphs: [
      'Across long ages, the entombed Old Gods inflicted the [[curse_of_flesh]] upon the Titans\' stone and iron servants, reshaping immortal constructs into mortal flesh-and-blood peoples.',
      'In the frozen north, certain [[vrykul]] clans birthed smaller, seemingly frail offspring—the earliest Humans. Rather than obey King Ymiron\'s decree to destroy them, desperate parents ferried those children south across the sea to Tirisfal Glades.',
    ],
    humanPaladinConnection:
      'Humanity takes root in the Eastern Kingdoms. Around 2,800 BDP, King Thoradin united warring tribes into the [[arathor]] Empire, forging a pact with the High Elves to crush the Amani during the Troll Wars. Centuries later, Arathor fractured into the [[seven_kingdoms]]—among them Lordaeron and southern Stormwind—cultivating the warrior codes and clerical traditions that would later birth the Paladin order.',
  },
  {
    id: 'era-4-first-war',
    eraNumber: 'Era IV',
    title: 'The Dark Portal & The First War',
    timeframe: 'Year 0–4 After the Dark Portal (ADP)',
    summaryParagraphs: [
      'Possessed by [[sargeras]]\'s lingering spirit, Guardian [[medivh]] conspired with Gul\'dan to open the [[dark_portal]] between dying Draenor and Azeroth\'s Black Morass, unleashing the Fel-corrupted Orcish Horde.',
    ],
    humanPaladinConnection:
      'The southern [[stormwind_city]] bore the Horde\'s fury alone. Alongside Sir [[anduin_lothar]], the gentle Clerics of [[northshire_abbey]] walked onto blood-soaked battlefields to heal wounded soldiers—yet lacking plate armor or martial weapons, many clerics were cut down. Following King Llane Wrynn\'s assassination and Stormwind\'s fall, Lothar evacuated Stormwind\'s surviving citizens and surviving clerics north to Lordaeron, planting the seed that created humanity\'s first Paladins.',
  },
  {
    id: 'era-5-second-war',
    eraNumber: 'Era V',
    title: 'The Second War & Birth of the Order of the Silver Hand',
    timeframe: 'Year 5–8 ADP',
    summaryParagraphs: [
      'To halt the Horde\'s northern march, the [[seven_kingdoms]], High Elves, and Dwarves forged the Alliance of Lordaeron under Sir [[anduin_lothar]] and King Terenas Menethil II. Despite Lothar\'s heroic fall at Blackrock Mountain, Alliance armies liberated Stormwind and shattered the [[dark_portal]].',
    ],
    humanPaladinConnection:
      'Birth of the Human Paladin: Remembering Northshire\'s martyred clerics, Archbishop [[alonsus_faol]] and [[anduin_lothar]] founded the Order of the [[silver_hand]]. Faol consecrated five legendary champions—led by [[uther]], alongside Turalyon, Saiden Dathrohan, Tirion Fordring, and Gavinrad the Dire—knights infused with the [[holy_light]] who fused pious healing with warhammer might.',
  },
  {
    id: 'era-6-third-war',
    eraNumber: 'Era VI',
    title: 'The Third War & The Scourge of Lordaeron',
    timeframe: 'Year 20–21 ADP',
    summaryParagraphs: [
      'Through Kel\'Thuzad\'s Plague of Undeath, the [[scourge]] annihilated northern Lordaeron and Quel\'Thalas on behalf of the [[burning_legion]]. At Mount Hyjal, Jaina Proudmoore\'s human expedition fought beside Thrall\'s New Horde and the Night Elves to destroy [[archimonde]] beneath Nordrassil.',
    ],
    humanPaladinConnection:
      'Humanity and the [[silver_hand]] endured their greatest betrayal. Prince [[arthas]]—a Paladin of the Silver Hand—descended into vengeance after purging Stratholme, claimed Frostmourne, slew King Terenas, and struck down his own mentor, [[uther]]. With Lordaeron overrun, surviving Silver Hand knights splintered—some descending into zealotry, while faithful knights marched south to reinforce [[stormwind_city]] and [[northshire_abbey]].',
  },
  {
    id: 'era-7-forsaken-kingdom',
    eraNumber: 'Era VII',
    title: 'The Forsaken Kingdom (The Four-Year Bridge)',
    timeframe: 'Year 21–24 ADP',
    summaryParagraphs: [
      'Chronicled in the [[forsaken_kingdom]], Lordaeron\'s ashes became a bitter battleground. Sylvanas Windrunner broke free of the Lich King\'s grasp, rallied sentient undead as the Forsaken, and seized the Undercity beneath the ruined capital.',
    ],
    humanPaladinConnection:
      'In the Prologue of Lordaeron\'s fall, Capital City guard [[garek_bandarion]] fought Baron Rivendare\'s Cult of the Damned before dying of the plague, rising as Forsaken beside Sylvanas, and later awakening the [[holy_light]] to sacrifice himself repelling Naxxramas—leaving [[bandarion_keep]] as an enduring testimony. Meanwhile, rebuilt [[stormwind_city]] emerged as humanity\'s southern sanctuary, though scarred from within: Highlord [[bolvar_fordragon]] governs beside young Anduin Wrynn while King Varian is missing, [[katrana_prestor]] weaves intrigue in the court, and unpaid builders formed the [[defias]].',
  },
  {
    id: 'era-8-forever',
    eraNumber: 'Era VIII',
    title: 'World of Warcraft: Forever ("Year 1" Time Bubble)',
    timeframe: 'Year 25 ADP — Present Continuity',
    summaryParagraphs: [
      'Set inside [[time_bubble]], World of Warcraft: Forever anchors itself directly after the [[forsaken_kingdom]] and BEFORE Molten Core or any reopening of the [[dark_portal]]. Instead of marching into later cosmic expansions, Azeroth deepens horizontally across classic regions and newly opened frontiers including [[zephras_isle]].',
    ],
    humanPaladinConnection:
      'In Elwynn Forest, Marshal McBride and Deputy Willem hold [[northshire_abbey]] with thinning patrols as kobolds overrun Echo Ridge and [[defias]] insurgents infiltrate the vineyards. Under Brother Sammuel and Brother Paxton, a new generation of Human Paladins swears the [[three_virtues]]—among them Kinqxelyoz, stepping forward in quiet resolve to defend Azeroth.',
  },
];

export const kinqxelyozLoreProfile: CharacterLoreProfile = {
  title: 'Kinqxelyoz Kinqxelyoz — Knight Aspirant of Northshire',
  archetypeTraits: [
    'Orphan of the Second War (20 Years Old)',
    'Calm & Composed Under Fire',
    'Handsome & Broad-Shouldered Physique',
    'Scholarly Intellect & Tactical Restraint',
    'Courageous Protector of the Helpless',
  ],
  originStoryParagraphs: [
    'Born around Year 5 ADP during the bitter exile and liberation years of the Second War, Kinqxelyoz lost both parents before memory could take root. When Stormwind\'s reclaiming families pushed south toward Elwynn around Year 6–7 ADP, lingering Blackrock warbands ambushed their convoy along the Redridge passes—his father, a steadfast Stormwind footman, and his mother, a former Northshire apprentice healer, died holding the ridge so refugees could escape.',
    'With no noble house or living kin remaining, Alliance patrols carried the orphaned infant straight into the newly reclaimed stone cloisters of [[northshire_abbey]]. Raised by veteran wardens and quiet archivists, he learned early that panic kills faster than blades.',
    'By Year 25 ADP, twenty years of disciplined sword drills, heavy abbey labor, and nightly study in Brother Paxton\'s scriptorium shaped Kinqxelyoz into a handsome, tall, and powerfully muscular young man. Yet his rarest strength is stillness: where reckless recruits roar threats at every bandit, Kinqxelyoz observes every angle, speaks concisely, and strikes with ice-calm precision when duty demands it.',
  ],
  humanAndCityLoreParagraphs: [
    'Southern humanity carries a dual legacy: the stubborn pride of ancient [[arathor]] and the grief-forged endurance of [[stormwind_city]], burned to ash in the First War and rebuilt stone by stone. Granite heroes watch over the Valley of Heroes, yet the crown sits uneasy—King Varian Wrynn has vanished, Highlord [[bolvar_fordragon]] rules alongside young Anduin Wrynn, [[katrana_prestor]] whispers beside the throne, and the betrayal of the Stonemasons\' Guild haunts Elwynn through the [[defias]].',
    'Amid those shadows, [[northshire_abbey]] endures as Stormwind\'s moral heart—a peaceful valley bordered by wolf-prowled woods and kobold-infested Echo Ridge, training new paladins in the footsteps of the First War\'s Clerics.',
  ],
  paladinCallingParagraphs: [
    'Kinqxelyoz did not seek the [[silver_hand]]\'s mantle out of vanity. Studying Abbey chronicles—and meditating on both [[arthas]]\'s tragic fall and Stormwind\'s own betrayal of its stonemasons—he saw that brute strength divorced from conscience only breeds new monsters.',
    'Guided by Brother Sammuel and Brother Paxton, Kinqxelyoz knelt before the Abbey altar and embraced the [[three_virtues]] of the [[holy_light]]: Respect, Tenacity, and Compassion. Blending heavy two-handed Retribution discipline with measured self-healing, he steps beyond Northshire\'s gates to protect an imperiled world.',
  ],
  coreGoals: [
    {
      id: 'goal-survival',
      title: '1. Survival & Frontier Mastery',
      description:
        'Master two-handed steel, Skinning, Mining, Cooking, and frontier Camping so neither ambush, hunger, nor broken supply lines can extinguish his flame.',
    },
    {
      id: 'goal-meaning',
      title: "2. Discovering the Meaning of an Orphan's Life",
      description:
        'Preserve lost histories, aid forgotten villagers, and answer why fate spared an unnamed orphan when kingdoms and legendary orders fell.',
    },
    {
      id: 'goal-azeroth',
      title: '3. Safeguarding Azeroth',
      description:
        "Stand courageously between innocent lives and rising threats—from Defias brigands in Elwynn to ancient dragons, Scourge remnants, and forgotten perils across Forever's Azeroth.",
    },
  ],
};