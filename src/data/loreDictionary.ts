import { LoreTermEntry } from '../types/chronicle';

export const loreDictionary: Record<string, LoreTermEntry> = {
  holy_light: {
    key: 'holy_light',
    term: 'The Holy Light',
    category: 'Cosmic',
    shortDefinition: 'A primordial cosmic force of creation, radiance, and moral conviction.',
    loreContext:
      "Channeling the Holy Light requires unyielding willpower and faith in the Three Virtues: Respect, Tenacity, and Compassion. It heals allies and sears shadow and corruption.",
  },
  void: {
    key: 'void',
    term: 'The Void & Old Gods',
    category: 'Cosmic',
    shortDefinition: 'The entropic shadow counterpart to the Light, ruled by the Void Lords.',
    loreContext:
      'In primordial times, the Void Lords hurled parasitic Old Gods across the cosmos; four buried themselves deep in Azeroth, founding the Black Empire before the Titans imprisoned them.',
  },
  burning_legion: {
    key: 'burning_legion',
    term: 'The Burning Legion',
    category: 'Threat',
    shortDefinition: 'A cosmic demon army forged by the fallen Titan Sargeras to burn creation.',
    loreContext:
      "Guided by Archimonde and Kil'jaeden, the Legion orchestrated the War of the Ancients, corrupted the Orcs via Gul'dan, and unleashed the Undead Scourge.",
  },
  vrykul: {
    key: 'vrykul',
    term: 'Vrykul',
    category: 'Human',
    shortDefinition: 'Titanic half-giant warriors from Northrend and the biological ancestors of Humanity.',
    loreContext:
      "Titan-forged iron vrykul were transformed into flesh-and-blood beings by the Old Gods' Curse of Flesh.",
  },
  curse_of_flesh: {
    key: 'curse_of_flesh',
    term: 'The Curse of Flesh',
    category: 'Cosmic',
    shortDefinition: 'An Old God affliction that turned metallic Titan-forged constructs into mortal races.',
    loreContext:
      'This curse gave rise to mortal humans (from Vrykul), dwarves (from Earthen), and gnomes (from Mechagnomes).',
  },
  arathor: {
    key: 'arathor',
    term: 'Empire of Arathor',
    category: 'Human',
    shortDefinition: 'The first unified Human nation (~2,800 BDP), founded by King Thoradin.',
    loreContext:
      "From Strom, Arathor allied with the High Elves of Quel'Thalas to crush the Amani Empire. Centuries later, Arathor fractured into Seven Kingdoms, including Lordaeron and Stormwind.",
  },
  dark_portal: {
    key: 'dark_portal',
    term: 'The Dark Portal',
    category: 'Location',
    shortDefinition: 'A dimensional gateway linking Draenor and Azeroth in the Blasted Lands.',
    loreContext:
      "Opened by the Sargeras-possessed Guardian Medivh and Gul'dan, igniting the First War against Stormwind. In WoW: Forever, it remains sealed.",
  },
  northshire_abbey: {
    key: 'northshire_abbey',
    term: 'Northshire Abbey',
    category: 'Location',
    shortDefinition: 'A sacred Stormwind sanctuary and cradle of Clerics and Paladins.',
    loreContext:
      "Home to the noble Clerics of Northshire during the First War; rebuilt after Stormwind's liberation as the training bastion for new recruits like Kinqxelyoz.",
  },
  silver_hand: {
    key: 'silver_hand',
    term: 'Order of the Silver Hand',
    category: 'Paladin',
    shortDefinition: 'The original knighthood of Human (and later Dwarven) Paladins.',
    loreContext:
      'Founded during the Second War by Archbishop Alonsus Faol and Uther the Lightbringer to fuse clerical faith with frontline martial arms.',
  },
  archimonde: {
    key: 'archimonde',
    term: 'Archimonde the Defiler',
    category: 'Threat',
    shortDefinition: 'Supreme Eredar commander of the Burning Legion slain at Mount Hyjal.',
    loreContext:
      "His death beneath the World Tree Nordrassil ended the Third War. In WoW: Forever, Mount Hyjal's scarred heights are a newly accessible high-level region.",
  },
  defias: {
    key: 'defias',
    term: 'The Defias Brotherhood',
    category: 'Threat',
    shortDefinition: 'Bitter former Stonemasons turned insurgents across Elwynn and Westfall.',
    loreContext:
      "Led by Edwin VanCleef after Stormwind's corrupt nobles refused to pay the Stonemasons' Guild for rebuilding Stormwind City following the First War.",
  },
  forsaken_kingdom: {
    key: 'forsaken_kingdom',
    term: 'Forsaken Kingdom Era',
    category: 'Forever-System',
    shortDefinition: 'The four-year bridge between Warcraft III and WoW: Forever.',
    loreContext:
      'Chronicled in Warcraft III: Reforged: Forsaken Kingdom. Sylvanas secures Lordaeron, while Lieutenant Garek Bandarion falls and rises as the first Undead Paladin.',
  },
  time_bubble: {
    key: 'time_bubble',
    term: 'The Year 1 Time Bubble',
    category: 'Forever-System',
    shortDefinition: "World of Warcraft: Forever's permanent Classic+ timeline at Year 25 ADP.",
    loreContext:
      'Positioned after Forsaken Kingdom and before Molten Core or any future Dark Portal reopening—expanding Azeroth horizontally at Level 60.',
  },
};
