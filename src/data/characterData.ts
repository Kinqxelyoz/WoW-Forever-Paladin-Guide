import { CharacterProfile } from '../types/chronicle';

export const characterProfile: CharacterProfile = {
  appName: "Kinqxelyoz, the Human Paladin's Chronicle",
  gameTitle: 'World of Warcraft: Forever (PC, Client 1.60.1)',
  gameLaunchDate: 'November 4, 2026',
  characterName: 'Kinqxelyoz Kinqxelyoz',
  faction: 'Alliance',
  race: 'Human',
  className: 'Paladin',
  targetSpec: 'Retribution Paladin (Lore Completionist + Battleground PvP)',
  playstyle: 'Single Long-Term Main Character',
  ruleset: 'US Normal PvE Ruleset',
  birthplace: 'Northshire Valley, Elwynn Forest',
  racials: [
    {
      name: 'Will to Survive',
      type: 'Active',
      effect: 'Instantly removes all Stun effects.',
    },
    {
      name: 'Perception',
      type: 'Active',
      effect: 'Dramatically increases stealth detection for 20 seconds.',
    },
    {
      name: 'Ruthless',
      type: 'Passive',
      effect: 'Increases critical strike chance with all spells and attacks by 1% (replaces weapon-specific skill racials).',
    },
    {
      name: 'The Human Spirit',
      type: 'Passive',
      effect: 'Increases Spirit by 10%.',
    },
  ],
  hardwareConstraints: {
    controller: 'GameSir Nova 2 Lite (2.4GHz Wireless / USB Wired, 1000Hz polling, Hall Effect sticks)',
    controllerLimitation: 'L4/R4 back paddles cannot bind keyboard keys; Native Gamepad UI locks Base A/B/X/Y buttons.',
    uiMode: 'WoW: Forever Built-in Native Gamepad UI (28 customizable trigger/D-pad crossbar slots)',
    networkLatency: '~150ms steady ping (Overseas connection to US Realm)',
    addonPriorityRule: 'Map, Minimap & Tooltips Strict Hierarchy: Questie (1st) > OneForAll (2nd) > RareScanner (3rd)',
  },
};
