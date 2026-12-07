import { CharacterLoreProfile, TimelineEra } from '../types/chronicle';

export const warcraftForeverTimeline: TimelineEra[] = [
  {
    id: 'era-1-cosmos',
    eraNumber: 'Era I',
    title: 'Cosmic Genesis & The Ordering of Azeroth',
    timeframe: 'Primordial Cosmos',
    summaryParagraphs: [
      'Before time had reckoning, the clash between [[holy_light]] and [[void]] birthed the physical Great Dark Beyond and the chaotic Twisting Nether. From coalescing worlds emerged the Titan Pantheon—world-shaping guardians of order.',
      "Upon discovering Azeroth, home to an extraordinarily potent slumbering world-soul, the Titans beheld the Black Empire of the [[void]]—four Old Gods enslaving primordial elementals. Forging the Keepers and metallic armies, the Pantheon imprisoned the Old Gods beneath the crust and anchored Azeroth's arcane lifeblood into the Well of Eternity.",
    ],
  },
  {
    id: 'era-2-ancients',
    eraNumber: 'Era II',
    title: 'The War of the Ancients & The Great Sundering',
    timeframe: '~10,000 Years Before the Dark Portal (BDP)',
    summaryParagraphs: [
      'Reckless arcane mastery by Queen Azshara and the Highborne drew the gaze of Sargeras and his [[burning_legion]]. Demons poured into Kalimdor until the Night Elves, Tauren, Earthen, Dragons, and Ancients shattered the portal.',
      'The implosion of the Well of Eternity triggered the Great Sundering, tearing the supercontinent apart into Kalimdor, the Eastern Kingdoms, Northrend, and Pandaria.',
    ],
  },
  {
    id: 'era-3-arathor',
    eraNumber: 'Era III',
    title: 'The Curse of Flesh & Rise of the Seven Human Kingdoms',
    timeframe: '~15,000–1,200 BDP',
    summaryParagraphs: [
      "Far to the north, certain [[vrykul]] clans afflicted by the [[curse_of_flesh]] birthed smaller, seemingly frail offspring—the earliest Humans. Rather than obey King Ymiron's decree to destroy them, loving parents ferried the children south across the sea to Tirisfal Glades.",
      'Over millennia, the subterranean Old Gods reshaped metallic Titan-forged constructs into mortal bloodlines across Azeroth.',
    ],
    humanPaladinConnection:
      "Humanity takes root on the Eastern Kingdoms. Around 2,800 BDP, King Thoradin united the fragmented tribes into the [[arathor]] Empire, partnering with High Elves to defeat the Amani Trolls. Though [[arathor]] eventually fractured into seven sovereign human nations—including Lordaeron, Dalaran, Alterac, Kul Tiras, Gilneas, Stromgarde, and Stormwind—humanity's warrior kings and early priesthood laid the cultural bedrock for future knights of the Light.",
  },
  {
    id: 'era-4-first-war',
    eraNumber: 'Era IV',
    title: 'The Dark Portal & The First War',
    timeframe: 'Year 0–4 After the Dark Portal (ADP)',
    summaryParagraphs: [
      "Corrupted by Sargeras's lingering spirit, Guardian Medivh joined the warlock Gul'dan to tear open the [[dark_portal]] between dying Draenor and Azeroth's Black Morass, unleashing the Fel-driven Orcish Horde.",
    ],
    humanPaladinConnection:
      "The southern Kingdom of Stormwind bore the Horde's onslaught alone. Alongside Commander Anduin Lothar, the gentle Clerics of [[northshire_abbey]] walked onto blood-soaked battlefields to mend wounded soldiers—yet lacking heavy plate or martial training, many clerics were cut down. Following King Llane Wrynn's assassination and Stormwind City's fall, Lothar led Stormwind's surviving citizens and wounded clerics north to Lordaeron, sowing the revelation that birthed the Paladin order.",
  },
  {
    id: 'era-5-second-war',
    eraNumber: 'Era V',
    title: 'The Second War & Birth of the Order of the Silver Hand',
    timeframe: 'Year 5–8 ADP',
    summaryParagraphs: [
      "To halt the Horde's northern march, the Seven Human Kingdoms, High Elves, and Dwarves forged the Alliance of Lordaeron under Anduin Lothar and King Terenas Menethil II. Ultimately, Alliance forces drove the Horde back across Khaz Modan, reclaimed Stormwind, and shattered the [[dark_portal]].",
    ],
    humanPaladinConnection:
      "Birth of the Human Paladin: Recognizing the tragic losses of Northshire's unarmored clerics, Archbishop Alonsus Faol and Anduin Lothar founded the Order of the [[silver_hand]]. Faol anointed five legendary first Paladins—Uther the Lightbringer, Turalyon, Saiden Dathrohan, Tirion Fordring, and Gavinrad the Dire—warriors infused with the [[holy_light]] who wielded warhammers and faith as one.",
  },
  {
    id: 'era-6-third-war',
    eraNumber: 'Era VI',
    title: 'The Third War & The Scourge of Lordaeron',
    timeframe: 'Year 20–21 ADP',
    summaryParagraphs: [
      "Disguised as an epidemic, the Lich King's Plague of Undeath annihilated the northern human kingdoms. At Mount Hyjal, Jaina Proudmoore's human expedition fought beside Thrall's New Horde and Tyrande's Night Elves to destroy [[archimonde]] beneath Nordrassil.",
    ],
    humanPaladinConnection:
      "Humanity and the [[silver_hand]] endured their darkest trial. Prince Arthas Menethil—a Paladin of the Silver Hand—succumbed to vengeance, purged Stratholme, claimed Frostmourne, slew his father King Terenas, and struck down Uther the Lightbringer himself. With Lordaeron overrun by the Scourge, surviving Silver Hand knights splintered—some zealous factions lost their grace, while faithful brethren marched south to reinforce Stormwind and [[northshire_abbey]].",
  },
  {
    id: 'era-7-forsaken-kingdom',
    eraNumber: 'Era VII',
    title: 'The Forsaken Kingdom (The Four-Year Bridge)',
    timeframe: 'Year 21–24 ADP',
    summaryParagraphs: [
      "Directly chronicled in Warcraft III: Reforged — Forsaken Kingdom, Lordaeron's ashes became a fractured warzone. Sylvanas Windrunner severed the Lich King's control, rallied free-willed undead as the Forsaken, and seized the ruins above Undercity.",
    ],
    humanPaladinConnection:
      "While Guard Lieutenant Garek Bandarion defended doomed Andorhal and Stratholme before rising as the first Undead Paladin—suffering agony every time he channels the [[holy_light]]—rebuilt Stormwind rose as humanity's last great bastion. Yet Stormwind's victory was scarred by betrayal: unpaid builders of the Stonemasons' Guild formed the [[defias]], while King Varian Wrynn vanished, leaving Regent Bolvar Fordragon and young Anduin Wrynn to hold the realm together.",
  },
  {
    id: 'era-8-forever',
    eraNumber: 'Era VIII',
    title: 'World of Warcraft: Forever ("Year 1" Time Bubble)',
    timeframe: 'Year 25 ADP — Present Continuity',
    summaryParagraphs: [
      "Entering [[time_bubble]], World of Warcraft: Forever pauses macro-cosmic timeline drift directly after Forsaken Kingdom and BEFORE Molten Core or any reopening of the Dark Portal. Azeroth unfolds horizontally across expanded classic territories and uncharted realms like Mount Hyjal, Shen'dralas, the Riverglades, and Zephras Isle.",
    ],
    humanPaladinConnection:
      "Stormwind's Marshal McBride and Deputy Willem hold [[northshire_abbey]] with thinning garrisons while kobolds raid the mines and [[defias]] insurgents stalk the vineyards. Under Brother Sammuel and Brother Paxton, a new generation of Human Paladins takes the Oath of the Light—among them Kinqxelyoz, stepping forward not for glory, but to protect the fractured world.",
  },
];

export const kinqxelyozLoreProfile: CharacterLoreProfile = {
  title: 'Kinqxelyoz Kinqxelyoz — Knight Aspirant of Northshire',
  archetypeTraits: [
    'Orphan of the Second War',
    'Calm & Composed Under Fire',
    'Handsome & Broad-Shouldered Physique',
    'Scholarly Intellect & Tactical Restraint',
    'Courageous Protector of the Helpless',
  ],
  originStoryParagraphs: [
    'Born around Year 5 ADP amid the desperate months when Stormwind refugees sheltered in Lordaeron and fought to reclaim their southern homeland, Kinqxelyoz lost both parents before memory could take shape—his father a steadfast Stormwind footman, his mother an apprentice field healer felled shielding fleeing villagers near the Redridge passes.',
    'With no surviving noble house or blood kin, the infant was brought to the rebuilt stone cloisters of [[northshire_abbey]]. Raised by quiet monks and veteran wardens, he learned early that panic kills faster than steel.',
    "By young adulthood, rigorous sword drills, stone-carrying chores, and nightly study in Brother Paxton's scriptorium forged Kinqxelyoz into a handsome, tall, and powerfully built young man. Yet what sets him apart is not his strength—it is his uncanny stillness. Where hot-blooded recruits shout threats at every kobold or bandit, Kinqxelyoz evaluates angles, speaks concisely, and acts only when victory or rescue demands it.",
  ],
  humanAndCityLoreParagraphs: [
    "Humanity of the south carries a dual inheritance: the unbreakable stubbornness of ancient [[arathor]] and the grief-hardened resilience of a kingdom burned to ash and rebuilt by hand. Stormwind City gleams anew with white granite statues along the Valley of Heroes, yet its heart aches—King Varian Wrynn is missing, Highlord Bolvar Fordragon governs beside the boy-prince Anduin, and political decay in the House of Nobles poisoned the Stonemasons into becoming the [[defias]].",
    "[[northshire_abbey]] remains Stormwind's moral anchor—quiet pastures bordered by wolf-haunted woods and Echo Ridge Mine, where the ghosts of the Clerics of Northshire still inspire recruits to guard the common folk.",
  ],
  paladinCallingParagraphs: [
    "Kinqxelyoz did not become a Paladin out of blind ambition. Studying old ledgers in [[northshire_abbey]]—and seeing how both Prince Arthas's pride and Stormwind's betrayal of its own stonemasons turned righteous men into monsters—he understood that brute strength without conscience merely breeds new ruin.",
    'Under the tutelage of Brother Sammuel and Brother Paxton, Kinqxelyoz knelt before the Abbey altar and took the Oath of the [[holy_light]]: Respect for every life, Tenacity against impossible darkness, and Compassion even when confronting bitter foes. Blending heavy two-handed Retribution discipline with disciplined self-healing, he steps past the Abbey gates to confront whatever awaits Azeroth.',
  ],
  coreGoals: [
    {
      id: 'goal-survival',
      title: '1. Survival & Frontier Mastery',
      description:
        'Hone martial craft, Skinning, Mining, and Campfire self-sufficiency so neither famine, wilderness ambush, nor broken supply lines can extinguish his flame.',
    },
    {
      id: 'goal-meaning',
      title: "2. Discovering the Meaning of an Orphan's Life",
      description:
        'Uncover lost chronicles, aid forgotten citizens, and answer why fate spared an anonymous orphan when kings and orders fell.',
    },
    {
      id: 'goal-azeroth',
      title: '3. Safeguarding Azeroth',
      description:
        "Stand between innocent villages and rising horrors—from Defias brigands in Elwynn to dragons, Old God remnants, and Burning Legion scars across Forever's Azeroth.",
    },
  ],
};
