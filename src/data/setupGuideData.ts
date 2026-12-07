import {
  AddonConfigEntry,
  ConsoleCommandItem,
  GamepadMappingRow,
  MacroTier,
} from '../types/chronicle';

export const gamepadHardwarePlan = {
  controllerModel: 'GameSir Nova 2 Lite',
  connectionRecommendation:
    'Use the 2.4GHz USB wireless dongle or USB wired connection (XInput mode) for 1000Hz polling stability. Switch both physical rear trigger locks to the SHORT (hair-trigger) position so LT and RT modifier layers engage instantaneously.',
  backPaddleMapping: [
    {
      paddle: 'L4 (Left Back Button)',
      mapToGamepadButton: 'D-Pad Left',
      reason:
        'Because L4 cannot send keyboard keys, mirroring D-Pad Left lets you trigger your core melee/heal macro while your left thumb stays glued to the movement stick (critical for melee kiting and PvP uptime).',
    },
    {
      paddle: 'R4 (Right Back Button)',
      mapToGamepadButton: 'A (Jump) or D-Pad Right',
      reason:
        'Mirroring A (Jump) or D-Pad Right allows camera turning on the Right Stick while jumping or firing Judgement/Holy Strike mid-strafe without lifting your thumb.',
    },
  ],
  inGameOptionsMenu: [
    'Escape -> Options -> Gameplay -> Gamepad: Check "Enable Gamepad UI".',
    'Set Stick Run Threshold and Backpedal Threshold to 0.25 - 0.30 (prevents sluggish turning or accidental slow-walk).',
    'Enable Built-in Swing Timer & Cooldown Manager: Options -> Advanced Options -> Check Swing Timer & Cooldown Manager (no external tainting swing addons needed early).',
    'Use Edit Mode (separate Gamepad layout) to tighten the bottom crossbar gap and move Swing Timer + Personal Resource Bar near center-bottom.',
    'Targeting Habit: Tap RB to target nearest enemy in front; hold RB to cycle targets. Tap LB to cycle friendly players for Blessing of Protection or emergency heals.',
  ],
};

export const gamepadMappingRows: GamepadMappingRow[] = [
  {
    id: 'base-a',
    physicalInput: 'A (Bottom Face)',
    layer: 'Base (Locked Native)',
    binding: 'Jump / Confirm Menu Selection',
    notes: 'Locked by WoW: Forever Native Gamepad UI. Never attempt to rebind via external software.',
  },
  {
    id: 'base-b',
    physicalInput: 'B (Right Face)',
    layer: 'Base (Locked Native)',
    binding: 'Cancel / Back / Exit Cursor Dialog',
    notes: 'Locked by Native Gamepad UI. Rapidly closes loot windows or clears hostile target when idle.',
  },
  {
    id: 'base-x',
    physicalInput: 'X (Left Face)',
    layer: 'Base (Locked Native)',
    binding: 'Soft-Target Interact (NPCs, Corpses, Quest Objects)',
    notes: 'Locked by Native Gamepad UI. Paired with classic loot sparkles so 150ms loot/interact never misses.',
  },
  {
    id: 'base-y',
    physicalInput: 'Y (Top Face)',
    layer: 'Base (Locked Native)',
    binding: 'Toggle Game Menu / Character Bag Anchor',
    notes: 'Locked by Native Gamepad UI. Hold/chord variants stay disabled on base face to preserve muscle memory.',
  },
  {
    id: 'l4-paddle',
    physicalInput: 'L4 Back Paddle (Hardware Mapped)',
    layer: 'L4 / R4 Back Paddles',
    binding: 'Mirrors D-Pad Left — Light Strike Core Macro',
    notes: 'Non-keyboard native controller mirror. Keeps left thumb glued to movement stick while spamming Holy Strike / Holy Light.',
  },
  {
    id: 'r4-paddle',
    physicalInput: 'R4 Back Paddle (Hardware Mapped)',
    layer: 'L4 / R4 Back Paddles',
    binding: 'Mirrors A (Jump) or D-Pad Right',
    notes: 'Non-keyboard native controller mirror. Enables right-stick camera steering while jumping or striking mid-strafe.',
  },
  {
    id: 'rt-layer',
    physicalInput: 'RT + X / Y / A / D-Pad',
    layer: 'R2 (Right Trigger)',
    binding: 'Judgement (RT+X), Seal of Righteousness (RT+Y), Repentance (RT+A), Stun/Purify (RT+Up)',
    notes: 'Judgement does NOT consume Seals in WoW: Forever—keep Seals on RT+Y and Judgement on RT+X.',
  },
  {
    id: 'lt-layer',
    physicalInput: 'LT + X / Y / D-Pad',
    layer: 'L2 (Left Trigger)',
    binding: 'Consecration (LT+X), Freedom (LT+Y), Seal Swap (LT+Right), Charger/Bubble (LT+Down)',
    notes: 'Short hair-trigger locks make LT modifier chords snap cleanly in PvP and dungeon pulls.',
  },
  {
    id: 'dual-layer',
    physicalInput: 'LT + RT + A / B',
    layer: 'L2 + R2 (Dual)',
    binding: 'Will to Survive (LT+RT+A), Aegis Emergency Self-Heal / BoP (LT+RT+B)',
    notes: 'Reserved for zero-accident panic buttons (stun break and emergency survival).',
  },
];

export const consoleCommands: ConsoleCommandItem[] = [
  {
    id: 'latency-150ms',
    title: '150ms Ping Combat Queue & Auto-Loot Fix',
    commandBlock: '/console SpellQueueWindow 250\n/console autoLootDefault 1',
    purpose:
      'At ~150ms latency, setting SpellQueueWindow to 250ms (ping + 100ms) keeps Judgement, Holy Strike, and Seal swaps flowing smoothly with zero wasted GCD gaps and zero stale cast locks.',
  },
  {
    id: 'gamepad-cvars',
    title: 'Native Gamepad UI Core CVars',
    commandBlock:
      '/console GamePadEnable 1\n/console GamePadCursorCentering 1\n/console GamePadCursorAutoEnable 1',
    purpose:
      'Enables Blizzard Native Gamepad UI and centers the virtual loot/UI cursor cleanly when interacting with DialogueUI and bags.',
  },
  {
    id: 'quest-sparkles',
    title: 'Restore Classic Quest Item & Crate Sparkles',
    commandBlock:
      '/console outlineModeShowLootEffectWhenDisabled 1\n/console graphicsOutlineMode 0',
    purpose:
      'WoW: Forever draws faint outlines on quest objects by default, which are easy to miss on a controller. These two commands restore classic golden ground sparkles.',
  },
  {
    id: 'camera-combat-qol',
    title: 'Controller Camera Zoom & Numeric Threat',
    commandBlock:
      '/console cameraDistanceMaxZoomFactor 4.0\n/console threatShowNumeric 1',
    purpose:
      'Unlocks full camera zoom for situational awareness in Elwynn mines/BGs and displays numeric threat % on BetterBlizzPlates.',
  },
];

export const progressiveMacroTiers: MacroTier[] = [
  {
    levelRange: '1-10',
    unlockSummary:
      "Lv 1: Seal of Righteousness, Devotion Aura, Holy Light | Lv 4: Judgement (does NOT consume Seals in Forever!), Blessing of Might | Lv 6: Holy Strike, Divine Protection, Seal of the Crusader | Lv 8: Hammer of Justice, Purify | Lv 10: Lay on Hands, Blessing of Protection, Seal of Fury, Righteous Fury.",
    macros: [
      {
        id: 'm-1-core',
        name: 'Light Strike (Core Spam)',
        gamepadSlot: 'L4 (mapped to D-Pad Left)',
        unlockedAtLevel: 1,
        futureNote:
          'Before Lv 6, replace Holy Strike with Judgement (Lv 4) or auto-attack; at Lv 6+ this handles both melee strikes and friendly heals in 1 slot.',
        code: '#showtooltip\n/startattack\n/cast [harm,nodead] Holy Strike; Holy Light',
        explanation:
          'Starts melee swing immediately and casts Holy Strike on enemies, or Holy Light on friendly targets / self when out of combat.',
      },
      {
        id: 'm-1-judge',
        name: 'Judgement + Auto-Swing',
        gamepadSlot: 'RT + X',
        unlockedAtLevel: 4,
        futureNote:
          'Because Judgement no longer consumes your Seal in WoW: Forever, keep Seal of Righteousness on RT + Y and press Judgement on cooldown.',
        code: '#showtooltip Judgement\n/startattack\n/cast Judgement',
        explanation:
          'Fires Judgement instantly while guaranteeing melee swings keep rolling.',
      },
      {
        id: 'm-1-panic',
        name: 'Aegis Self-Heal / BoP',
        gamepadSlot: 'LT + RT + B',
        unlockedAtLevel: 1,
        futureNote:
          'At Lv 1-5 this acts as instant self Holy Light; at Lv 6 swap to Divine Protection, and at Lv 10 use Blessing of Protection [@player].',
        code: '#showtooltip\n/stopcasting\n/cast [@player] Holy Light',
        explanation:
          'Emergency self-heal guaranteed to target Kinqxelyoz even while targeting a hostile mob on controller.',
      },
    ],
  },
  {
    levelRange: '11-20',
    unlockSummary:
      'Lv 10+ Ret Talents unlock (Benediction, Sanctified Judgement) | Lv 12: Redemption | Lv 14: Blessing of Wisdom | Lv 16: Retribution Aura | Lv 18: Blessing of Freedom | Lv 20: Consecration, Exorcism, Flash of Light, Blessing of Kings (all baseline!).',
    macros: [
      {
        id: 'm-11-utility',
        name: 'Stun / Redeem / Purify',
        gamepadSlot: 'RT + D-Pad Up',
        unlockedAtLevel: 8,
        futureNote:
          'Combines Lv 8 Hammer of Justice, Lv 8 Purify, and Lv 12 Redemption into one gamepad slot.',
        code: '#showtooltip\n/cast [harm,nodead] Hammer of Justice; [help,dead] Redemption; [help,nodead] Purify; [@player] Purify',
        explanation:
          'Context-smart button: Stuns live enemies, resurrects dead allies, or cleanses poisons/diseases.',
      },
      {
        id: 'm-11-aoe',
        name: 'Holy AoE / Exorcism',
        gamepadSlot: 'LT + X',
        unlockedAtLevel: 20,
        code: '#showtooltip\n/startattack\n/cast [mod:shift] Exorcism; Consecration',
        explanation:
          'Drops baseline Consecration on regular press; use LT+X or add Exorcism on LT+B for Undead/Demon targets.',
      },
    ],
  },
  {
    levelRange: '21-30',
    unlockSummary:
      "Lv 20: Verigan's Fist + Seal of Command (11-pt Talent) | Lv 25: Pursuit of Justice & Sacred Arbiter (Holy Strike refreshes all Judgements!) | Lv 30: Repentance (21-pt Talent).",
    macros: [
      {
        id: 'm-21-freedom',
        name: 'Freedom & Stun Break (PvP)',
        gamepadSlot: 'LT + Y',
        unlockedAtLevel: 18,
        code: '#showtooltip Blessing of Freedom\n/cast [help,nodead][@player] Blessing of Freedom',
        explanation:
          'Instant anti-root/snare for WSG, Arathi Basin, and dungeon kiting.',
      },
      {
        id: 'm-21-human',
        name: 'Will to Survive (Human Racial)',
        gamepadSlot: 'LT + RT + A',
        unlockedAtLevel: 1,
        futureNote:
          'Essential in Lv 20-30 PvP brackets against Rogue Kidney Shot and Paladin Hammer of Justice.',
        code: '#showtooltip Will to Survive\n/cast Will to Survive',
        explanation:
          'Dedicated panic stun-break on an easy double-trigger press.',
      },
      {
        id: 'm-25-arbiter',
        name: 'Sacred Arbiter Refresh Combo',
        gamepadSlot: 'L4 (upgrade Light Strike at Lv 25+)',
        unlockedAtLevel: 25,
        code: '#showtooltip Holy Strike\n/startattack\n/cast Holy Strike',
        explanation:
          'With Sacred Arbiter (Lv 25), Holy Strike deals +20% damage and refreshes active Judgements on the target.',
      },
    ],
  },
  {
    levelRange: '31-40',
    unlockSummary:
      'Lv 30: Repentance (6s incapacitate) + Darkspear Islands BG opens | Lv 34: Divine Shield | Lv 40: Unsealed Wrath capstone (stores up to 3 Seal Echoes on white hits for 15s; swapping Seals unleashes stored Echoes!) + Warhorse + Dual Spec.',
    macros: [
      {
        id: 'm-31-repent',
        name: 'Repentance Clean CC',
        gamepadSlot: 'RT + A',
        unlockedAtLevel: 30,
        code: '#showtooltip Repentance\n/stopattack\n/cast Repentance',
        explanation:
          'Critically includes /stopattack so your white swing never breaks your 20-yard Repentance crowd control.',
      },
      {
        id: 'm-40-twist',
        name: 'Unsealed Wrath Seal Swapper',
        gamepadSlot: 'LT + D-Pad Right',
        unlockedAtLevel: 40,
        code: '#showtooltip\n/castsequence reset=10 Seal of Command, Seal of Righteousness',
        explanation:
          'Land 3 auto-attacks with Seal of Command to build 3 Echoes, then press once to swap to Seal of Righteousness and unleash all stored Echoes.',
      },
    ],
  },
  {
    levelRange: '41-50',
    unlockSummary:
      "Lv 44: Hammer of Wrath (becomes instant cast via Champion of the Light 5/5) | Mid-40s Riverglades & Shen'dralas progression.",
    macros: [
      {
        id: 'm-44-how',
        name: 'Hammer of Wrath Execute',
        gamepadSlot: 'RT + D-Pad Left',
        unlockedAtLevel: 44,
        code: '#showtooltip Hammer of Wrath\n/startattack\n/cast [harm,nodead] Hammer of Wrath',
        explanation:
          '30-yard finisher for runners in Darkspear Islands, Arathi Basin, and elite mobs.',
      },
    ],
  },
  {
    levelRange: '51-60+',
    unlockSummary:
      'Lv 60: Charger epic mount questline, Legacy Maxing, Onyxia / Barrow Deeps / Hyjal Summit raids, and Rank 14 PvP.',
    macros: [
      {
        id: 'm-60-mount-bubble',
        name: 'Charger / Emergency Bubble',
        gamepadSlot: 'LT + D-Pad Down',
        unlockedAtLevel: 40,
        code: '#showtooltip\n/cast [nocombat] Summon Charger; Divine Shield',
        explanation:
          'Summons your Charger (or Warhorse at Lv 40) out of combat, and casts Divine Shield if ambushed in combat.',
      },
    ],
  },
];

export const recommendedExtraAddons: AddonConfigEntry[] = [
  {
    addonName: 'Forever Loot Sparkles (or Shiny Loot Forever)',
    status: 'recommended-add',
    category: 'Navigation & Quests',
    overlapsWith: ['None (reinforces loot sparkle CVars)'],
    settingsInstructions: [
      'Automatically re-applies outlineModeShowLootEffectWhenDisabled = 1 on every login so graphics preset changes never erase quest item sparkles.',
    ],
  },
  {
    addonName: 'ForeverPad',
    status: 'recommended-add',
    category: 'Combat & UI',
    overlapsWith: ['Native Gamepad Crossbar layout (non-tainting cosmetic wrapper)'],
    settingsInstructions: [
      'Optional lightweight layout scaler if you want cleaner button sizes on Blizzard Native Gamepad UI without replacing bindings.',
    ],
  },
  {
    addonName: 'Attune',
    status: 'recommended-add',
    category: 'Navigation & Quests',
    overlapsWith: [
      'OneForAll Dungeon tab (only install at Lv 18+ if you want visual attunement trees; monitor for Gamepad UI taint)',
    ],
    settingsInstructions: [
      'Disable minimap icon and keep hidden inside OneForAll or open via /attune to avoid Native Gamepad UI taint.',
    ],
  },
];

export const installedAddonConfigs: AddonConfigEntry[] = [
  {
    addonName: 'Questie + QuestieDB (QuestieTrace: disabled)',
    status: 'enabled',
    category: 'Navigation & Quests',
    priorityRank: 1,
    overlapsWith: ['OneForAll Quest Pins', 'RareScanner', 'GatherLite'],
    settingsInstructions: [
      'PRIMARY MAP & MINIMAP AUTHORITY: Keep World Map & Minimap ! / ? icons ENABLED.',
      'Disable Questie Auto-Accept / Auto-Turn-in so DialogueUI + Spoken audio work smoothly for lore immersion.',
      'Choose ONE Tracker: Keep Blizzard_ObjectiveTracker ON and disable Questie Tracker (or vice versa) to avoid duplicate quest lists.',
      'Native Gamepad UI Stability Tip (Build 1.60.1): If a false blocked-action popup occurs on controller, type /reload rather than disabling Questie.',
    ],
  },
  {
    addonName: 'ForeverQuestTint',
    status: 'enabled',
    category: 'Navigation & Quests',
    overlapsWith: ['Works directly atop Questie & DialogueUI'],
    settingsInstructions: [
      'In /fqt: Enable "Tint Questie ! and ? map icons" and enable the Infinity marker after Forever-exclusive quests.',
      'Keep parchment teal tint ON so brand-new WoW: Forever storylines stand out clearly from Classic quests.',
    ],
  },
  {
    addonName: 'OneForAll',
    status: 'enabled',
    category: 'Navigation & Quests',
    priorityRank: 2,
    overlapsWith: ['Questie', 'GatherLite', 'Leatrix_Plus', 'AllTheThings'],
    settingsInstructions: [
      'SECONDARY AUTHORITY: Open /ofa -> Settings and DISABLE World Map & Minimap Quest/Objective Pins so Questie owns all quest markers.',
      'DISABLE OneForAll Auto-Loot / Auto-Sell / Auto-Quest features (let Leatrix_Plus + LootTriage manage those).',
      'KEEP ENABLED: Minimap Button Collector (packs all addon icons neatly), Dungeon Maps & Loot Tables, Library Books tracker, Camping Planner, and Profession Recipes.',
    ],
  },
  {
    addonName: 'RareScanner',
    status: 'enabled',
    category: 'Navigation & Quests',
    priorityRank: 3,
    overlapsWith: ['Questie', 'Spoken Audio', 'AllTheThings Tooltips'],
    settingsInstructions: [
      'TERTIARY AUTHORITY: In /rarescanner, show map/minimap skulls ONLY for unkilled Rares and unopened Treasures (hide discovered/filtered pins).',
      'Turn OFF RareScanner extra drop tooltips (AllTheThings + Auctionator already own tooltips).',
      'Lower RareScanner alert volume or switch to a subtle chime so it never cuts over Spoken voice acting.',
    ],
  },
  {
    addonName: 'GatherLite',
    status: 'enabled',
    category: 'Navigation & Quests',
    overlapsWith: ['Questie', 'RareScanner'],
    settingsInstructions: [
      'Disable World Map resource icons while leveling quests (enable temporarily only during dedicated Mining loops).',
      'Keep Minimap nodes active ONLY for active professions (Mining/Herbalism) at 10-12px size and 65% opacity so Questie icons stay crisp.',
    ],
  },
  {
    addonName: 'AllTheThings + Auctionator',
    status: 'enabled',
    category: 'Economy & Loot',
    overlapsWith: ['Each other on item tooltips'],
    settingsInstructions: [
      'Set AllTheThings Tooltip Mode to COMPACT (hold modifier only when inspecting full drop sources) to prevent massive controller tooltips.',
      'Keep Auctionator Auction/Vendor price lines enabled so you never accidentally vendor scarce reagents or BoE upgrades.',
    ],
  },
  {
    addonName: 'ForeverChronicle (+ Modules) vs AutoBiographer & CleanPhotoModeForever',
    status: 'enabled',
    category: 'Lore & Immersion',
    overlapsWith: ['Triple milestone tracking & screenshot triggers'],
    settingsInstructions: [
      'Keep ForeverChronicle (+ Adventures, Kalimdor, EasternKingdoms; esES disabled) as your PRIMARY adventure journal (/fc).',
      'Inside AutoBiographer: DISABLE Auto-Screenshots and Chat Milestone Announcements (or disable AutoBiographer completely) so it never duplicates ForeverChronicle snapshots.',
      'Keep CleanPhotoModeForever manual for scenic roleplay screenshots.',
    ],
  },
  {
    addonName: 'DialogueUI + Spoken (All Alliance/Shared/Bosses/Places/Readables Packs)',
    status: 'enabled',
    category: 'Lore & Immersion',
    overlapsWith: ['Leatrix_Plus auto-questing'],
    settingsInstructions: [
      'Disable any instant quest auto-accept/complete in Leatrix_Plus so DialogueUI stays open while Spoken reads quest lore aloud.',
      'Enable Spoken Queue Mode so consecutive NPC lines play cleanly in order.',
    ],
  },
  {
    addonName: 'Leatrix_Plus + LootTriage',
    status: 'enabled',
    category: 'Economy & Loot',
    overlapsWith: ['Auto-loot / junk selling'],
    settingsInstructions: [
      'Use Leatrix_Plus for Faster Auto-Loot, Auto-Sell Gray Junk, Auto-Repair, and Max Camera Zoom.',
      'Use LootTriage strictly for smart lowest-value bag cleanup alerts when bags fill up.',
    ],
  },
  {
    addonName: 'BetterBlizzPlates + DBM Suite + GTFO + FiveSecondRule + TomTom + BtWQuests + Narcissus + LFGForever + ForeverFishing',
    status: 'enabled',
    category: 'Combat & UI',
    overlapsWith: ['Narcissus_GamePad (MUST remain disabled)'],
    settingsInstructions: [
      'Keep Narcissus_GamePad DISABLED forever so it never hijacks Native Gamepad UI.',
      'Keep DBM (Core, GUI, StatusBarTimers, SoundEventsPack, VPVEM, Party-Forever, Party-Vanilla, PvP, Raids-Vanilla, Azeroth) & GTFO ON for dungeons/BGs.',
      'Configure FiveSecondRule (/fsr) directly inside your Player Mana Frame to minimize screen clutter.',
      'Keep !BugGrabber + BugSack enabled (and !Swatter / !ImprovedErrorFrame disabled) to silently trap Lua warnings.',
    ],
  },
];
