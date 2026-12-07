import { LoreTermEntry } from '../types/chronicle';

export const loreDictionary: Record<string, LoreTermEntry> = {
  holy_light: {
    key: 'holy_light',
    term: 'The Holy Light',
    category: 'Cosmic',
    shortDefinition: 'A primordial cosmic force of creation, radiance, and moral conviction.',
    loreContext:
      'Channeling the Holy Light demands unyielding willpower and devotion to the Three Virtues. It mends allies and sears undead, shadow, and demonic corruption.',
  },
  three_virtues: {
    key: 'three_virtues',
    term: 'The Three Virtues',
    category: 'Paladin',
    shortDefinition: 'Respect, Tenacity, and Compassion — the moral foundation of the Holy Light.',
    loreContext:
      'Taught to every Paladin initiate at Northshire Abbey and Stormwind Cathedral: Respect recognizes all creatures\' place, Tenacity refuses to bow to despair, and Compassion stays mindless cruelty.',
  },
  void: {
    key: 'void',
    term: 'The Void & Old Gods',
    category: 'Cosmic',
    shortDefinition: 'The entropic shadow counterpart to the Light, manifested on Azeroth by the Old Gods.',
    loreContext:
      'In primordial times, four parasitic Old Gods crashed onto Azeroth, enslaved the Elemental Lords, and raised the Black Empire before the Titans imprisoned them beneath the earth.',
  },
  titan_pantheon: {
    key: 'titan_pantheon',
    term: 'The Titan Pantheon',
    category: 'Cosmic',
    shortDefinition: 'Godlike world-shapers of Arcane order born from cosmic world-souls.',
    loreContext:
      'Led by Aman\'Thul, the Pantheon discovered Azeroth\'s nascent world-soul, forged the Keepers to defeat the Old Gods, and sculpted Azeroth\'s seas and continents.',
  },
  black_empire: {
    key: 'black_empire',
    term: 'The Black Empire',
    category: 'Threat',
    shortDefinition: 'The ancient nightmare civilization ruled by the Old Gods and Elemental Lords.',
    loreContext:
      'Spanning primeval Azeroth prior to Titan ordering, its shattered obsidian citadels and entombed horrors still whisper beneath the world\'s crust.',
  },
  well_of_eternity: {
    key: 'well_of_eternity',
    term: 'The Well of Eternity',
    category: 'Location',
    shortDefinition: 'A vast lake of condensed arcane energy left where the Titans healed Azeroth.',
    loreContext:
      'Its luminous waters catalyzed Night Elf civilization and lured Sargeras\'s gaze; its catastrophic implosion during the War of the Ancients tore the world apart.',
  },
  sargeras: {
    key: 'sargeras',
    term: 'Sargeras the Fallen Titan',
    category: 'Threat',
    shortDefinition: 'Former champion of the Pantheon who fell to despair and forged the Burning Legion.',
    loreContext:
      'Believing existence was too flawed to save from the Void, Sargeras shattered his own order and led an endless crusade to burn all worlds clean.',
  },
  burning_legion: {
    key: 'burning_legion',
    term: 'The Burning Legion',
    category: 'Threat',
    shortDefinition: 'A cosmic demon army commanded by Sargeras, Archimonde, and Kil\'jaeden.',
    loreContext:
      'Responsible for the War of the Ancients, the Fel corruption of the Orcish Horde on Draenor, and the unleashing of the Undead Scourge.',
  },
  azshara: {
    key: 'azshara',
    term: 'Queen Azshara & The Highborne',
    category: 'Cosmic',
    shortDefinition: 'Vain ancient ruler of the Kaldorei Empire whose arcane excess invited the Legion.',
    loreContext:
      'When the Well of Eternity collapsed, Azshara and her inner court sank beneath the sea while exiled Highborne later reshaped arcane history across Azeroth.',
  },
  vrykul: {
    key: 'vrykul',
    term: 'Vrykul',
    category: 'Human',
    shortDefinition: 'Titanic half-giant warriors of the frozen north and biological ancestors of Humanity.',
    loreContext:
      'Originally forged of iron by the Titans, certain Vrykul clans succumbed to the Curse of Flesh and gave birth to smaller mortal children—the first Humans.',
  },
  curse_of_flesh: {
    key: 'curse_of_flesh',
    term: 'The Curse of Flesh',
    category: 'Cosmic',
    shortDefinition: 'An Old God affliction that turned metallic Titan-forged constructs into mortal races.',
    loreContext:
      'This lingering corruption gradually transformed iron Vrykul into Humans, stone Earthen into Dwarves, and Mechagnomes into mortal Gnomes.',
  },
  arathor: {
    key: 'arathor',
    term: 'Empire of Arathor',
    category: 'Human',
    shortDefinition: 'The first unified Human nation (~2,800 BDP), founded by King Thoradin.',
    loreContext:
      'From Strom, Arathor forged a legendary pact with the High Elves to crush the Amani Trolls during the Troll Wars. Its eventual splintering birthed the Seven Human Kingdoms.',
  },
  seven_kingdoms: {
    key: 'seven_kingdoms',
    term: 'The Seven Human Kingdoms',
    category: 'Human',
    shortDefinition: 'Stormwind, Lordaeron, Dalaran, Stromgarde, Kul Tiras, Gilneas, and Alterac.',
    loreContext:
      'Born from the fragmentation of Arathor. By Year 25 ADP in WoW: Forever, Lordaeron lies ruined, Alterac is disgraced, Gilneas is walled, and Stormwind stands as humanity\'s southern anchor.',
  },
  dark_portal: {
    key: 'dark_portal',
    term: 'The Dark Portal',
    category: 'Location',
    shortDefinition: 'A dimensional gateway linking Draenor and Azeroth in the Blasted Lands.',
    loreContext:
      'Opened by the Sargeras-possessed Guardian Medivh and Gul\'dan, igniting the First War. Shattered at the end of the Second War; in WoW: Forever, it remains sealed.',
  },
  medivh: {
    key: 'medivh',
    term: 'Medivh, The Last Guardian',
    category: 'Human',
    shortDefinition: 'Tragic human mage possessed from birth by Sargeras\'s spirit.',
    loreContext:
      'After opening the Dark Portal and sparking Stormwind\'s ruin, Medivh was slain by Lothar and Khadgar—only to return as a mysterious prophet warning mortals during the Third War.',
  },
  anduin_lothar: {
    key: 'anduin_lothar',
    term: 'Sir Anduin Lothar',
    category: 'Human',
    shortDefinition: 'The Lion of Azeroth — supreme commander of Stormwind and the Alliance of Lordaeron.',
    loreContext:
      'Champion of King Llane who evacuated Stormwind\'s survivors across the sea and united the Alliance in the Second War, falling heroically beneath Blackrock Mountain.',
  },
  northshire_abbey: {
    key: 'northshire_abbey',
    term: 'Northshire Abbey',
    category: 'Location',
    shortDefinition: 'Stormwind\'s historic sanctuary and cradle of Clerics and Paladins.',
    loreContext:
      'Home to the gentle Clerics of Northshire during the First War; rebuilt after Stormwind\'s liberation as the training bastion where Kinqxelyoz swore his oath.',
  },
  stormwind_city: {
    key: 'stormwind_city',
    term: 'Kingdom of Stormwind',
    category: 'Location',
    shortDefinition: 'Humanity\'s proud southern jewel, rebuilt from ash after the First War.',
    loreContext:
      'Guarded by the statues of the Valley of Heroes, Stormwind endures in Year 25 ADP under Regent Bolvar Fordragon and young Anduin Wrynn while sinister intrigue festers within.',
  },
  alonsus_faol: {
    key: 'alonsus_faol',
    term: 'Archbishop Alonsus Faol',
    category: 'Paladin',
    shortDefinition: 'Spiritual architect of the Order of the Silver Hand during the Second War.',
    loreContext:
      'Seeing Northshire\'s unarmored clerics slaughtered in the First War, Faol conceived warriors who wielded both steel and the Holy Light—humanity\'s first Paladins.',
  },
  silver_hand: {
    key: 'silver_hand',
    term: 'Order of the Silver Hand',
    category: 'Paladin',
    shortDefinition: 'The original knighthood of Human (and later Dwarven) Paladins.',
    loreContext:
      'Anointed by Archbishop Faol and led by Uther the Lightbringer. Though shattered in Lordaeron during the Third War, its faithful remnants endure in Stormwind and Northshire.',
  },
  uther: {
    key: 'uther',
    term: 'Uther the Lightbringer',
    category: 'Paladin',
    shortDefinition: 'First Paladin of the Silver Hand and mentor to Prince Arthas Menethil.',
    loreContext:
      'A beacon of compassion and martial mastery throughout the Second War, Uther fell defending King Terenas\'s urn against his own fallen pupil at Andorhal.',
  },
  arthas: {
    key: 'arthas',
    term: 'Prince Arthas Menethil',
    category: 'Threat',
    shortDefinition: 'Fallen Paladin of Lordaeron who claimed Frostmourne and became Death Knight of the Scourge.',
    loreContext:
      'Driven by pride and vengeance after purging Stratholme, Arthas slew King Terenas, murdered Uther, and merged with the Lich King atop Icecrown.',
  },
  scourge: {
    key: 'scourge',
    term: 'The Undead Scourge',
    category: 'Threat',
    shortDefinition: 'The Lich King\'s necromantic legion that annihilated Lordaeron and Quel\'Thalas.',
    loreContext:
      'Engineered by the Burning Legion to soften Azeroth before breaking free under Arthas and Ner\'zhul. Remains an ever-present blight in the Plaguelands.',
  },
  archimonde: {
    key: 'archimonde',
    term: 'Archimonde the Defiler',
    category: 'Threat',
    shortDefinition: 'Eredar left-hand commander of Sargeras slain beneath Nordrassil.',
    loreContext:
      'Summoned to Azeroth during the Third War, his destruction at Mount Hyjal bought the mortal races fragile survival at the cost of the Night Elves\' immortality.',
  },
  forsaken_kingdom: {
    key: 'forsaken_kingdom',
    term: 'Forsaken Kingdom Campaign',
    category: 'Forever-System',
    shortDefinition: 'The four-year narrative bridge between Warcraft III and WoW: Forever.',
    loreContext:
      'Chronicled in Warcraft III: Reforged — Forsaken Kingdom. Sylvanas secures Undercity beneath Lordaeron while Guard Garek Bandarion\'s fall and rebirth unfold.',
  },
  garek_bandarion: {
    key: 'garek_bandarion',
    term: 'Garek Bandarion',
    category: 'Paladin',
    shortDefinition: 'Lordaeron city guard who died fighting the Scourge and awakened the Light as Forsaken.',
    loreContext:
      'After falling to the plague battling Rivendare\'s Cult of the Damned, Garek rose beside Sylvanas and Dark Ranger Anya before sacrificing himself in Naxxramas wielding the Light.',
  },
  bandarion_keep: {
    key: 'bandarion_keep',
    term: 'Bandarion Keep & Tyr\'s Watch',
    category: 'Forever-System',
    shortDefinition: 'Stronghold of Forsaken Paladins in WoW: Forever carrying Garek\'s legacy.',
    loreContext:
      'Led by Danitha Morr and Leonid Barthalomew, Tyr\'s Watch demonstrates how Forever diverges from static timelines to explore free-willed undead paladins.',
  },
  bolvar_fordragon: {
    key: 'bolvar_fordragon',
    term: 'Highlord Bolvar Fordragon',
    category: 'Paladin',
    shortDefinition: 'Noble Paladin and Regent Lord of Stormwind during King Varian\'s absence.',
    loreContext:
      'Governs Stormwind beside young Prince Anduin Wrynn while covertly shadowed by Lady Katrana Prestor\'s court intrigues.',
  },
  katrana_prestor: {
    key: 'katrana_prestor',
    term: 'Lady Katrana Prestor',
    category: 'Threat',
    shortDefinition: 'Mysterious Stormwind royal advisor manipulating the House of Nobles.',
    loreContext:
      'Secretly the black dragon Onyxia in mortal guise—widening the rift between Stormwind\'s nobility and unpaid laborers that birthed the Defias Brotherhood.',
  },
  defias: {
    key: 'defias',
    term: 'The Defias Brotherhood',
    category: 'Threat',
    shortDefinition: 'Former Stonemasons turned red-masked insurgents across Elwynn and Westfall.',
    loreContext:
      'Led by Edwin VanCleef after Stormwind\'s corrupt nobles refused to pay the Stonemasons\' Guild for rebuilding Stormwind City following the First War.',
  },
  time_bubble: {
    key: 'time_bubble',
    term: 'The Year 1 Time Bubble',
    category: 'Forever-System',
    shortDefinition: 'World of Warcraft: Forever\'s permanent Level 60 Classic+ timeline at Year 25 ADP.',
    loreContext:
      'Anchored directly after Forsaken Kingdom and before Molten Core or any Dark Portal reopening—expanding Azeroth horizontally without Retail\'s later expansions.',
  },
  zephras_isle: {
    key: 'zephras_isle',
    term: 'Mount Hyjal, Zephras Isle & Riverglades',
    category: 'Forever-System',
    shortDefinition: 'Flagship classic-era horizons opened in World of Warcraft: Forever.',
    loreContext:
      'Unfinished mysteries across Azeroth finally unlock—including scarred Mount Hyjal, Shen\'dralas, the Skyborne highborne refuge on Zephras Isle, and the Riverglades.',
  },
};