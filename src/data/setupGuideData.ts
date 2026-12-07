import {
  AddonConfigEntry,
  AddonSkipRule,
  ConsoleCommandItem,
  GamepadMappingRow,
  MacroTier,
} from '../types/chronicle';

export const gamepadHardwarePlan = {
  controllerModel: 'GameSir Nova 2 Lite (Hall Effect · 1000Hz · 2-Way Trigger Stops)',
  connectionRecommendation:
    'Always use the 2.4GHz USB wireless dongle or wired USB-C cable (XInput mode) — only dongle/wired sustain the true 1000Hz polling rate (Bluetooth is slower). Flip both rear Trigger Lock switches to SHORT pull, then gently pull LT & RT all the way down 3 times so the controller auto-calibrates trigger travel distance. (Alternatively on long pull, hold M + LT/RT for 2s to toggle software Hair Trigger). Keep a keyboard nearby only for chat typing.',
  backPaddleMapping: [
    {
      paddle: 'L4 (Left Back Paddle)',
      mapToGamepadButton: 'D-Pad Left',
      reason:
        'Programming steps: Hold M + L4 until Home flashes white slowly -> tap D-Pad Left -> press L4 again to save (exiting early clears it!). Mirrors D-Pad Left so you spam off-GCD Judgement + Holy Strike while your left thumb never leaves the movement stick.',
    },
    {
      paddle: 'R4 (Right Back Paddle)',
      mapToGamepadButton: 'A (Jump) or D-Pad Right',
      reason:
        'Programming steps: Hold M + R4 until Home flashes white slowly -> tap A (Jump) or D-Pad Right -> press R4 again to save. Frees your right thumb to steer camera/cone-targeting smoothly during melee strafes and PvP jumps.',
    },
  ],
  inGameOptionsMenu: [
    'Hardware Anti-Mistake Combos (Nova 2 Lite): Double-click M anytime to clear accidental Turbo buttons. Hold M + LS or M + RS (2s) to toggle Hall Effect initial stick deadzone if testing 0-deadzone drift. NEVER hold M + D-Pad Down (2s) accidentally — that swaps A-B and X-Y into Switch layout!',
    'Enable Native Gamepad UI: Escape -> Options -> Gameplay -> Gamepad (Beta) -> Check "Enable Gamepad UI" & "Show Input Legend" (switch to Compact Action Bar in Edit Mode once chords become muscle memory).',
    'Stick Threshold Calibration (Proven Forever Setting): Set BOTH Backpedal Stick Threshold and Stick Run Threshold to 0.60 - 0.70 (60-70%). Pulling the stick partway back lets you deliberately backpedal while facing enemies to Parry/Dodge; pulling fully back turns and sprints away.',
    'Built-in Client Systems (Use Instead of Heavy Addons): Forever includes Enhanced UI, Damage Meter, Single-Window Bags, Edit Mode, and Options -> Advanced Options -> Swing Timer & Cooldown Manager (far safer than third-party combat trackers under 1.60.1 API restrictions; note WeakAuras does NOT exist on Forever).',
    'Critical 1.60.1 Analog Bug — Avoid [@mouseover] Macros: Forever has a confirmed engine bug where True Analog stick movement anchors an invisible centered cursor that hijacks [@mouseover] onto friendly players standing in center screen! Always use [help,nodead][@player] + LB party cycling or tap B to self-heal.',
    'Action Bar Sets & Built-in HUD Chords: Hold LB + RB + D-Pad Left/Right to swap across 3 Action Bar Sets (84 slots — never scroll past Set 3 to Set "S" or type /reload if locked). Native Chords: LB+RB+B (Bag), LB+RB+Y (Buffs), LB+RB+Up (Tracker), LB+RB+Down (Chat), LB+RB+R-Stick (Zoom).',
    'Targeting & Beta Quirks: Tap RB for nearest front enemy, or HOLD RB + move Right Stick to cone-target. Tap LB to cycle friends, or HOLD LB + D-Pad for party portraits. If action bars freeze after looting/NPC talk, tap B/Select once; if Gamepad edit fails to slot a macro, drag it with a mouse once.',
  ],
};

export const gamepadMappingRows: GamepadMappingRow[] = [
  {
    id: 'base-a',
    physicalInput: 'A (Bottom Face)',
    layer: 'Base (Locked Native)',
    binding: 'Jump / Confirm Menu Selection',
    notes: 'Locked by Native Gamepad UI. Mirror on R4 if you jump-strafe heavily in Warsong Gulch / Arathi Basin.',
  },
  {
    id: 'base-b',
    physicalInput: 'B (Right Face)',
    layer: 'Base (Locked Native)',
    binding: 'Cancel / Back / Clear Target for Instant Self-Cast',
    notes: 'Locked by Native Gamepad UI. Tapping B drops target so Holy Light heals Kinqxelyoz immediately without touching [@mouseover].',
  },
  {
    id: 'base-x',
    physicalInput: 'X (Left Face)',
    layer: 'Base (Locked Native)',
    binding: 'Soft-Target Interact (NPCs, Corpses, Quest Crates, Bobbers)',
    notes: 'Locked by Native Gamepad UI. Pairs seamlessly with restored quest sparkles and Forever Fishing one-button mode.',
  },
  {
    id: 'base-y',
    physicalInput: 'Y (Top Face)',
    layer: 'Base (Locked Native)',
    binding: 'Toggle Game Menu / Character Bag / UI Anchor',
    notes: 'Locked by Native Gamepad UI. Hold/chord variants stay unassigned on base face to prevent accidental menu popups in PvP.',
  },
  {
    id: 'l4-paddle',
    physicalInput: 'L4 Back Paddle (M + L4 -> D-Pad Left)',
    layer: 'L4 / R4 Back Paddles',
    binding: 'Core Spam — Off-GCD Judgement + Holy Strike / Holy Light',
    notes: 'Non-keyboard hardware mirror. Because Judgement is off-GCD in Forever, L4 fires both Judgement & Holy Strike in the same second!',
  },
  {
    id: 'r4-paddle',
    physicalInput: 'R4 Back Paddle (M + R4 -> A or D-Pad Right)',
    layer: 'L4 / R4 Back Paddles',
    binding: 'Jump OR Turn Evil / Focus Stun / Secondary Utility',
    notes: 'Non-keyboard hardware mirror. Keeps right thumb glued to camera stick for directional RB cone-targeting.',
  },
  {
    id: 'rt-layer',
    physicalInput: 'RT (Ctrl) + X / Y / A / B / D-Pad',
    layer: 'R2 (Right Trigger)',
    binding: 'Judgement Ranged (RT+X), Active Seal (RT+Y), Repentance (RT+A), Focus HoJ / HoJ (RT+Up), Hammer of Wrath (RT+Left), Turn Evil (RT+Right)',
    notes: 'Standalone Judgement on RT+X allows 10-yd ranged pulls even while Holy Strike is on cooldown.',
  },
  {
    id: 'lt-layer',
    physicalInput: 'LT (Shift) + X / B / Y / A / D-Pad',
    layer: 'L2 (Left Trigger)',
    binding: 'Consecration (LT+X), Exorcism (LT+B), Freedom (LT+Y), Blessing of Sacrifice (LT+A), Seal Twist Swapper (LT+Right), Charger/Bubble (LT+Down)',
    notes: 'Exorcism sits cleanly on LT+B — NEVER put [mod:shift] inside an LT macro because LT itself acts as Shift!',
  },
  {
    id: 'dual-layer',
    physicalInput: 'LT + RT + A / B / X / Y',
    layer: 'L2 + R2 (Dual)',
    binding: 'Will to Survive (LT+RT+A), Divine Shield Cancel-Toggle / BoP (LT+RT+B), Lay on Hands (LT+RT+X), Hearthstone Escape / Buffs (LT+RT+Y)',
    notes: 'Reserved for deliberate panic cooldowns; zero risk of misfiring during normal rotation.',
  },
  {
    id: 'bumper-chords',
    physicalInput: 'LB + RB + B / Y / D-Pad / R-Stick',
    layer: 'Native HUD Shortcuts',
    binding: 'Backpack (B), Buffs (Y), Quest Tracker (Up), Chat (Down), Action Bar Sets 1-3 (Left/Right), Camera Zoom (R-Stick)',
    notes: 'Built-in Blizzard HUD shortcuts; hold LT or RT to switch focus between overlapping open frames (e.g., Bag + Quest Log).',
  },
];

export const consoleCommands: ConsoleCommandItem[] = [
  {
    id: 'latency-150ms',
    title: '150ms Ping Spell Queue & Combat Responsiveness',
    commandBlock:
      '/console SpellQueueWindow 250\n/console autoLootDefault 1\n/console Sound_EnableErrorSpeech 0\n/console InstantQuestText 1',
    purpose:
      'Sets SpellQueueWindow to Ping + 100ms (150 + 100 = 250ms; check anytime via /dump GetCVar("SpellQueueWindow")), enables auto-loot, mutes repetitive "Ability is not ready" audio while mashing L4, and pops DialogueUI quest text instantly.',
  },
  {
    id: 'gamepad-cvars',
    title: 'Native Gamepad UI & Multi-Monitor Cursor Lock',
    commandBlock:
      '/console GamePadEnable 1\n/console GamePadCursorCentering 1\n/console GamePadCursorAutoEnable 1\n/console ClipCursor 1',
    purpose:
      'Activates Blizzard Native Gamepad UI, auto-centers cursor for loot/UI, and traps the virtual mouse inside the WoW window so it never wanders onto another monitor.',
  },
  {
    id: 'quest-sparkles',
    title: 'Restore Classic Quest Item, Ore & Crate Sparkles',
    commandBlock:
      '/console outlineModeShowLootEffectWhenDisabled 1\n/console graphicsOutlineMode 0',
    purpose:
      'Restores classic golden sparkles on quest crates, herbs, and veins (default Forever subtle outlines are hard to see from controller camera distance).',
  },
  {
    id: 'camera-nameplates',
    title: 'Forever Max Camera Zoom (4.0) & 41yd Nameplates',
    commandBlock:
      '/console cameraDistanceMaxZoomFactor 4\n/console nameplateMaxDistance 41\n/console nameplateOverlapV 0.8\n/console threatShowNumeric 1',
    purpose:
      'Forever supports camera zoom up to 4.0 (default 1.9), extends nameplate/RB targeting range from 20yd default out to 41yd, tightens stacked nameplates cleanly for BetterBlizzPlates, and shows numeric threat %.',
  },
];

export const progressiveMacroTiers: MacroTier[] = [
  {
    levelRange: '1-10',
    unlockSummary:
      'Lv 1: Devotion Aura, Holy Light, Seal of Righteousness | Lv 4: Judgement (OFF-GCD & keeps Seal!), Blessing of Might | Lv 6: Holy Strike, Seal of the Crusader, Divine Protection | Lv 8: Hammer of Justice, Purify | Lv 10: Lay on Hands (20-min CD in Forever!), Blessing of Protection, Seal of Fury (Prot taunt seal), Righteous Fury.',
    macros: [
      {
        id: 'm-1-core',
        name: 'Light Strike (One-Button Judge + Holy Strike)',
        gamepadSlot: 'L4 (mapped to D-Pad Left)',
        unlockedAtLevel: 1,
        futureNote:
          'Because Judgement is OFF-GCD in WoW: Forever, L4 casts BOTH Judgement and Holy Strike in the exact same second once Lv 6 unlocks! (At Lv 1-5 before Holy Strike, it still rolls /startattack, Judgement at Lv 4, and Holy Light when targeting friends/out of combat).',
        code: '#showtooltip Holy Strike\n/startattack\n/cast [harm,nodead] Judgement\n/cast [harm,nodead] Holy Strike; Holy Light',
        explanation:
          'Starts melee swings, weaves off-GCD Judgement + Holy Strike on foes, and casts Holy Light on friendly targets or yourself when idle.',
      },
      {
        id: 'm-1-judge',
        name: 'Ranged Judgement Pull (10 yd)',
        gamepadSlot: 'RT + X',
        unlockedAtLevel: 4,
        futureNote:
          'Judgement does not consume your Seal in Forever. Keep Seal of Righteousness on RT+Y and press RT+X for 10-yd pulls or filler damage while Holy Strike is on CD.',
        code: '#showtooltip Judgement\n/startattack\n/cast [harm,nodead] Judgement',
        explanation:
          'Clean 10-yard ranged Judgement pull without triggering melee swing errors.',
      },
      {
        id: 'm-1-panic',
        name: 'Aegis Self-Heal / BoP (No Mouseover Bug)',
        gamepadSlot: 'LT + RT + B',
        unlockedAtLevel: 1,
        futureNote:
          "Uses [@player] safely (avoids Forever's Analog center-cursor mouseover bug!). At Lv 6 swap to Divine Protection; at Lv 10 use /cast [@player] Blessing of Protection (note BoP shares 1-min Forbearance).",
        code: '#showtooltip\n/stopcasting\n/cast [@player] Holy Light',
        explanation:
          'Emergency self-cast guaranteed to save Kinqxelyoz even while locked onto an enemy.',
      },
      {
        id: 'm-10-loh',
        name: 'Lay on Hands (Target Friend or Self)',
        gamepadSlot: 'LT + RT + X',
        unlockedAtLevel: 10,
        futureNote:
          'Lay on Hands has a 20-minute cooldown in Forever (down from 60 min!). Safe controller syntax without [@mouseover].',
        code: '#showtooltip Lay on Hands\n/stopcasting\n/cast [help,nodead][@player] Lay on Hands',
        explanation:
          'Restores 100% max HP to your selected ally via LB, or yourself immediately if targeting an enemy or nothing.',
      },
    ],
  },
  {
    levelRange: '11-20',
    unlockSummary:
      'Lv 10+ Ret Talents (Benediction, Improved Judgement, Sanctified Judgement 60% Seal mana refund) | Lv 12: Redemption, Parry | Lv 14: Blessing of Wisdom | Lv 16: Retribution Aura | Lv 18: Blessing of Freedom | Lv 20: Blessing of Kings (trainer!), Consecration (full dmg on first 4 targets), Exorcism, Flash of Light, Seal of Command (11-pt Ret talent).',
    macros: [
      {
        id: 'm-11-utility',
        name: 'Stun / Redeem / Purify (3-in-1)',
        gamepadSlot: 'RT + D-Pad Up',
        unlockedAtLevel: 8,
        futureNote:
          'Includes /stopcasting so Hammer of Justice interrupts enemy heals immediately mid-cast (Paladins have no Kick in 1.60.1!). Swap Purify to Cleanse at Lv 42-44.',
        code: '#showtooltip\n/stopcasting\n/cast [harm,nodead] Hammer of Justice; [help,dead] Redemption; [help,nodead][@player] Purify',
        explanation:
          'Stuns live enemies, resurrects dead allies, or cleanses poisons/diseases safely without mouseover bugs.',
      },
      {
        id: 'm-11-aoe',
        name: 'Consecration (Dedicated AoE)',
        gamepadSlot: 'LT + X',
        unlockedAtLevel: 20,
        futureNote:
          'Never put [mod:shift] inside LT+X because LT acts as Shift! Consecration hits full damage on up to 4 targets.',
        code: '#showtooltip Consecration\n/startattack\n/cast Consecration',
        explanation:
          'Drops baseline Consecration cleanly for multi-mob pulls and dungeon packs.',
      },
      {
        id: 'm-11-exorcism',
        name: 'Exorcism + Off-GCD Judgement',
        gamepadSlot: 'LT + B',
        unlockedAtLevel: 20,
        code: '#showtooltip Exorcism\n/startattack\n/cast [harm,nodead] Judgement\n/cast [harm,nodead] Exorcism',
        explanation:
          'Fires Exorcism and off-GCD Judgement together against Undead and Demons in Duskwood, Scarlet Monastery, and dungeons.',
      },
      {
        id: 'm-18-freedom',
        name: 'Blessing of Freedom (Safe Controller)',
        gamepadSlot: 'LT + Y',
        unlockedAtLevel: 18,
        futureNote:
          "Avoids [@mouseover] so Forever's hidden analog cursor never throws Freedom onto a bystander instead of Kinqxelyoz!",
        code: '#showtooltip Blessing of Freedom\n/cast [help,nodead][@player] Blessing of Freedom',
        explanation:
          'Breaks roots/snares on your LB-selected ally or yourself instantly in WSG and Arathi Basin.',
      },
    ],
  },
  {
    levelRange: '21-30',
    unlockSummary:
      "Lv 20: Verigan's Fist + Seal of Command (double Judgement dmg on stunned targets!) | Lv 22: Concentration Aura, Seal of Justice (PvP Stun Seal) | Lv 24: Turn Undead (Turn Evil talent cuts cast by 1s & fears Warlock Demons!) | Lv 25: Pursuit of Justice (+15% speed) & Sacred Arbiter (+20% Holy Strike dmg & refreshes Judgements) | Lv 30: Repentance (21-pt Ret talent), Seal of Light.",
    macros: [
      {
        id: 'm-21-human',
        name: 'Will to Survive (Human Stun Break)',
        gamepadSlot: 'LT + RT + A',
        unlockedAtLevel: 1,
        futureNote:
          'Essential in WSG/AB against Rogue Kidney Shot and enemy Paladins so you can save PvP trinket or stack escapes.',
        code: '#showtooltip Will to Survive\n/cast Will to Survive',
        explanation:
          'Instant Human stun removal on a crisp double-trigger button.',
      },
      {
        id: 'm-24-turnevil',
        name: 'Turn Evil (Anti-Undead & Warlock Demon Fear)',
        gamepadSlot: 'RT + D-Pad Right',
        unlockedAtLevel: 24,
        futureNote:
          "With Ret's Turn Evil talent (-1.0s cast, -10s CD, affects Demons), fears enemy Warlock Felhunters/Succubi and Lich/Undead adds in PvP & dungeons!",
        code: '#showtooltip Turn Undead\n/stopcasting\n/cast [harm,nodead] Turn Undead',
        explanation:
          'Fast utility crowd control against Undead mobs and Warlock demons.',
      },
      {
        id: 'm-25-arbiter',
        name: 'Trinkets + Judge + Holy Strike (Lv 25+ Upgrade)',
        gamepadSlot: 'L4 (Upgrade Light Strike at Lv 25+)',
        unlockedAtLevel: 25,
        futureNote:
          'Sacred Arbiter adds +20% Holy Strike damage and refreshes Judgement debuffs. Slots 13/14 automatically fire usable DPS/PvP trinkets before striking!',
        code: '#showtooltip Holy Strike\n/use 13\n/use 14\n/startattack\n/cast [harm,nodead] Judgement\n/cast [harm,nodead] Holy Strike; Holy Light',
        explanation:
          'Upgrades your core L4 spam button to weave trinket cooldowns, off-GCD Judgement, and Sacred Arbiter Holy Strike cleanly.',
      },
    ],
  },
  {
    levelRange: '31-40',
    unlockSummary:
      'Lv 30: Repentance (6s Humanoid CC) + Darkspear Islands BG (30–60) opens | Lv 34: Divine Shield | Lv 38: Seal of Wisdom | Lv 40: Unsealed Wrath capstone + Summon Warhorse + Plate Mail + Dual Spec! Note: ONLY white hits store Echoes (max 3 stacks, 15s) — Holy Strike & Windfury procs do NOT.',
    macros: [
      {
        id: 'm-30-focushoj',
        name: 'PvP Focus Healer Stun (Hammer of Justice)',
        gamepadSlot: 'RT + D-Pad Up (PvP Action Set 2)',
        unlockedAtLevel: 8,
        futureNote:
          'In 30–60 BGs (Darkspear Islands/AB/WSG), /focus the enemy healer via mouse once at clash start, then stun them mid-heal without leaving your kill target!',
        code: '#showtooltip Hammer of Justice\n/stopcasting\n/cast [@focus,harm,nodead][harm,nodead] Hammer of Justice',
        explanation:
          'Stops your cast and stuns your Focus target (enemy healer), or falls back to your current target.',
      },
      {
        id: 'm-31-repent',
        name: 'Repentance Clean CC',
        gamepadSlot: 'RT + A',
        unlockedAtLevel: 30,
        code: '#showtooltip Repentance\n/stopcasting\n/stopattack\n/cast Repentance',
        explanation:
          'Stops casting and kills auto-attack so a stray white swing never breaks your 20-yard Repentance crowd control.',
      },
      {
        id: 'm-34-bubble',
        name: 'Divine Shield (Press Again to Cancel)',
        gamepadSlot: 'LT + RT + B (Upgrade at Lv 34)',
        unlockedAtLevel: 34,
        futureNote:
          'Also keep a side macro (/cast Divine Shield + /use Hearthstone) outside PvP for emergency open-world escapes!',
        code: '#showtooltip Divine Shield\n/stopcasting\n/cancelaura Divine Shield\n/cast Divine Shield',
        explanation:
          'First press activates Divine Shield mid-cast; second press cancels it instantly to preserve burst timing or stop dropping flags.',
      },
      {
        id: 'm-40-twist',
        name: 'Unsealed Wrath Seal Twist (Weapon-Speed Calibrated)',
        gamepadSlot: 'LT + D-Pad Right',
        unlockedAtLevel: 40,
        futureNote:
          'Sim-verified Forever twist ratios: (1) Slow 2H 3.30+ speed: 3 white hits Seal of Command -> swap Seal of Righteousness 1 swing (or Seal of Justice in PvP for 3 stun rolls!). (2) Med 2.60-3.20: 2 hits Righteousness -> 1 hit Command. (3) Fast <=2.50: 3 hits Righteousness -> 1 hit Fury!',
        code: '#showtooltip\n/castsequence reset=10 Seal of Command, Seal of Righteousness',
        explanation:
          'One-button Seal twist toggle calibrated for slow two-handed Unsealed Wrath 3-Echo bursts.',
      },
    ],
  },
  {
    levelRange: '41-50',
    unlockSummary:
      'Lv 40: Dual Spec Tank/PvE unlocked (Prot uses Seal of Fury + Swift Judgement taunt!) | Lv 42-44: Cleanse (replaces Purify) | Lv 44: Hammer of Wrath (instant-cast with Champion of the Light 5/5) | Lv 46: Blessing of Sacrifice (breaks incoming Polymorph/Blind/Sap in PvP!) | Lv 50: Holy Wrath.',
    macros: [
      {
        id: 'm-44-how',
        name: 'Hammer of Wrath Execute',
        gamepadSlot: 'RT + D-Pad Left',
        unlockedAtLevel: 44,
        code: '#showtooltip Hammer of Wrath\n/startattack\n/cast [harm,nodead] Hammer of Wrath',
        explanation:
          '30-yard instant finisher for fleeing flag carriers and dungeon bosses.',
      },
      {
        id: 'm-46-sac',
        name: 'Blessing of Sacrifice (CC-Breaker)',
        gamepadSlot: 'LT + A',
        unlockedAtLevel: 46,
        futureNote:
          'Cast on a teammate taking damage before an enemy Mage/Rogue tries to Sheep/Blind you — incoming tick breaks your CC! Safe LB-target syntax without mouseover bug.',
        code: '#showtooltip Blessing of Sacrifice\n/cast [help,nodead] Blessing of Sacrifice',
        explanation:
          'Transfers damage from your LB-targeted ally to break incoming crowd control in PvP.',
      },
      {
        id: 'm-40-prottaunt',
        name: 'Dual Spec Prot Off-Spec: Seal of Fury Taunt + Swift Judge',
        gamepadSlot: 'L4 / RT+X (Action Set 3 when Tanking)',
        unlockedAtLevel: 40,
        futureNote:
          'In Forever, Seal of Fury active + Judgement acts as a true Taunt; Swift Judgement unleashes your Seal on its own separate cooldown!',
        code: '#showtooltip Swift Judgement\n/startattack\n/cast Swift Judgement\n/cast Judgement',
        explanation:
          'Dual-Judgement threat opener/taunt for Prot Dual Spec dungeon tanking.',
      },
    ],
  },
  {
    levelRange: '51-60+',
    unlockSummary:
      'Lv 52/54/60: Greater Blessings (Note: Blessing of Salvation, Light, Sanctuary & Sanctity Aura are NOT in 1.60.1!) | Lv 60: Charger questline, Legacy Maxing, Onyxia / Barrow Deeps / Hyjal Summit raids, and Rank 14 PvP.',
    macros: [
      {
        id: 'm-60-mount-bubble',
        name: 'Charger / Combat Emergency Bubble',
        gamepadSlot: 'LT + D-Pad Down',
        unlockedAtLevel: 40,
        futureNote:
          'In Battlegrounds, keep a bought Stormwind Steed on a side slot so pre-gate mounting never wastes mana or risks a Holy school lockout.',
        code: '#showtooltip\n/cast [nocombat] Summon Charger; Divine Shield',
        explanation:
          'Summons your Charger out of combat, and casts Divine Shield if ambushed in combat.',
      },
    ],
  },
];

export const recommendedExtraAddons: AddonConfigEntry[] = [
  {
    addonName: 'ForeverQuestFilter',
    status: 'recommended-add',
    category: 'Navigation & Quests',
    installTiming: 'Install NOW (Lv. 1)',
    whyEssential:
      'Ultimate Completionist planner: queries your existing QuestieDB to find every eligible quest you missed before leaving a zone and sends routes straight to TomTom.',
    overlapsWith: ['Zero overlap — reads local QuestieDB without adding competing map pins'],
    settingsInstructions: [
      'Click "Accept-Ready Preset" + "Here" (current zone) before moving to a new zone so zero breadcrumb or off-path quests slip past.',
    ],
    tooltipGuides: [
      {
        id: 'fqf-settings',
        pillLabel: 'Settings & Presets',
        kind: 'settings',
        title: 'ForeverQuestFilter Optimal Setup',
        bullets: [
          'Enable one-click "Accept-Ready Preset" (checks Req Level Met + Pre-Reqs Met + Excludes Quest Log + Excludes Item Drops).',
          'Set Level Filter to "My Lvl (±2)" and Continent/Zone to "Here" when sweeping a zone before leaving.',
          'Set Faction filter to Auto (Alliance) and toggle "Class Only" whenever checking for Paladin quests.',
        ],
      },
      {
        id: 'fqf-tips',
        pillLabel: 'Completionist Trick',
        kind: 'tips',
        title: 'Pre-Exit Zone Audit Trick',
        bullets: [
          'Right before leaving Northshire, Elwynn, or Westfall, hit "Accept-Ready" -> push missing quests into TomTom Crazy Arrow to sweep stragglers in 3 minutes.',
          'Toggle "Include Item-Drop Starters" briefly at the end of a zone to spot missable quest items (like Nibbled-On Book) you might not have looted yet.',
        ],
      },
      {
        id: 'fqf-overlap',
        pillLabel: 'Zero-Overlap Rule',
        kind: 'anti-overlap',
        title: 'How It Respects Questie #1',
        bullets: [
          'Adds zero competing world/minimap icon layers—it reads your existing QuestieDB offline and routes via your existing TomTom arrow.',
        ],
      },
    ],
  },
  {
    addonName: 'Spoken Storylines',
    status: 'recommended-add',
    category: 'Lore & Immersion',
    installTiming: 'Install NOW (Lv. 1)',
    whyEssential:
      'Turns your Spoken audio packs into 750+ organized, multi-zone story arcs with Native Gamepad D-Pad support (/sps focus) and Midnight Glass styling.',
    overlapsWith: ['Companion atop Spoken + Blizzard_ObjectiveTracker (keep Blizzard tracker visible)'],
    settingsInstructions: [
      'Use /sps for Storylines Compendium and /sps active for storyline chains — leave "Hide Blizzard Quest Tracker" UNCHECKED.',
    ],
    tooltipGuides: [
      {
        id: 'sps-settings',
        pillLabel: 'Settings & Gamepad',
        kind: 'settings',
        title: 'Spoken Storylines Setup (/sps settings)',
        slashCommands: ['/sps', '/sps active', '/sps focus', '/sps settings', '/sps stop'],
        bullets: [
          'Theme: Switch to "Midnight Glass" or "Obsidian Frost" in the gear popover to match Kinqxelyoz\'s deep sapphire/arcane palette.',
          'Gamepad Mode: Bind a chat/side macro to "/sps focus" so you can navigate Active Storylines with controller D-pad without stealing gameplay focus.',
          'Scale 85%-95%, Opacity 70%-80%, and keep Start-of-Storyline banner unlocked & tucked neatly top-right.',
        ],
      },
      {
        id: 'sps-tips',
        pillLabel: 'Lore Immersion Trick',
        kind: 'tips',
        title: 'Seamless Cross-Zone Lore Flow',
        bullets: [
          'Before starting a new zone loop, open /sps to see which quests link into multi-zone arcs and Spoken Readables links.',
          'Use "Play Remaining" if you entered a chain mid-way so Spoken catches you up on the story you missed.',
        ],
      },
      {
        id: 'sps-overlap',
        pillLabel: 'Zero-Overlap Rule',
        kind: 'anti-overlap',
        title: 'Preventing Tracker Overlap',
        bullets: [
          'Keep "Hide Blizzard Quest Tracker" OFF inside /sps settings unless you deliberately switch to /sps active as your sole tracker.',
          'Keep Questie Tracker OFF so Blizzard_ObjectiveTracker stays your primary HUD quest list.',
        ],
      },
    ],
  },
  {
    addonName: 'Forever Loot Sparkles',
    status: 'recommended-add',
    category: 'Navigation & Quests',
    installTiming: 'Install NOW (Lv. 1)',
    whyEssential:
      'Locks classic golden sparkles onto quest crates, herbs, and copper veins permanently so Native Gamepad X-button interaction never misses hidden objects.',
    overlapsWith: ['Zero overlap — enforces native CVar automatically'],
    settingsInstructions: [
      'Install and enable once; no configuration needed (automatically enforces outlineModeShowLootEffectWhenDisabled = 1 across reloads).',
    ],
    tooltipGuides: [
      {
        id: 'fls-tips',
        pillLabel: 'Gamepad Synergy',
        kind: 'tips',
        title: 'Why It Matters on GameSir Nova 2 Lite',
        bullets: [
          'When sitting back with a controller camera zoomed to 4.0, WoW Forever\'s default faint quest outlines are nearly invisible in tall grass or mines.',
          'Sparkles spotlight Milly\'s Harvest crates, Kobold Tracks, and Copper Veins immediately so you walk straight up and tap X.',
        ],
      },
      {
        id: 'fls-overlap',
        pillLabel: 'Zero-Overlap Rule',
        kind: 'anti-overlap',
        title: 'Pairs Cleanly with BetterBlizzPlates',
        bullets: [
          'Do NOT install Shiny Loot Forever at the same time — pick Forever Loot Sparkles only. BetterBlizzPlates respects your outline settings cleanly.',
        ],
      },
    ],
  },
  {
    addonName: 'Manners',
    status: 'recommended-add',
    category: 'Combat & UI',
    installTiming: 'Install NOW or by Lv. 10 (Before WSG / Dungeons)',
    whyEssential:
      'Essential Paladin Blessing button for controller players: buffs missing Might/Wisdom/Kings on party/BG teammates & passers-by in 1 press and restores your enemy target automatically.',
    overlapsWith: ['Zero overlap — relies on standard Friendly Nameplates & Action Bar slot'],
    settingsInstructions: [
      'Type /manners -> answer the 2 setup questions -> drag its smart button onto a controller Action Bar slot (e.g., Action Set 2 or LT+RT+Y).',
    ],
    tooltipGuides: [
      {
        id: 'mnr-settings',
        pillLabel: '1-Min Setup',
        kind: 'settings',
        title: 'Manners Controller Setup (/manners)',
        slashCommands: ['/manners', '/manners snooze', '/manners help'],
        bullets: [
          'Run /manners -> complete the 4-step wizard -> put the Manners button on a controller crossbar slot (works natively on Gamepad!).',
          'Enable "Buff myself" so Manners reminds you whenever your own Devotion/Retribution Aura or Blessing of Might drops!',
          'Enable "Return favour" & "Ready check group first" for effortless dungeon and BG etiquette.',
        ],
      },
      {
        id: 'mnr-tips',
        pillLabel: 'Paladin Pro Tricks',
        kind: 'tips',
        title: 'Smart Buff Priority & PvP Safety',
        bullets: [
          'Automatically handles Greater Blessings by class at Lv 52+, skips dead/out-of-range players, and never wastes buffs on wrong classes.',
          'On US Normal PvE, Manners automatically avoids buffing PvP-flagged strangers when you are unflagged so you never accidentally flag yourself!',
          'Type /manners snooze inside Stormwind if you want zero passer-by buff prompts while banking/auctioning.',
        ],
      },
      {
        id: 'mnr-overlap',
        pillLabel: 'Zero-Overlap Rule',
        kind: 'anti-overlap',
        title: 'Pairs Cleanly with BetterBlizzPlates',
        bullets: [
          'Uses Blizzard Friendly Nameplates to detect nearby unbuffed allies—works cleanly alongside BetterBlizzPlates without replacing unit frames.',
        ],
      },
    ],
  },
  {
    addonName: 'Forever Pally Seal Cooldowns (or Unsealed Wrath Tracker at Lv. 40)',
    status: 'recommended-add',
    category: 'Combat & UI',
    installTiming: 'Install at Lv. 20–40 (When Seal of Command / Unsealed Wrath unlock)',
    whyEssential:
      'WoW Forever 1.60.1 hides third-party combat aura APIs; these addons hook Blizzard\'s own native aura system so Seal timers & 3-Echo Unsealed Wrath cues work reliably in combat.',
    overlapsWith: ['Use ONLY ONE of the two (never install both simultaneously!)'],
    settingsInstructions: [
      'Choose Forever Pally Seal Cooldowns for clean Seal duration alerts from Lv 20+, OR Unsealed Wrath Tracker at Lv 40 for glowing 3-Echo twist prompts.',
    ],
    tooltipGuides: [
      {
        id: 'psc-settings',
        pillLabel: 'Setup & Anchor',
        kind: 'settings',
        title: 'In-Combat Seal Tracker Setup',
        bullets: [
          'Enable Blizzard Options -> Advanced Options -> Cooldown Manager & Swing Timer first.',
          'Anchor the Seal Cooldowns / 3-Echo glow indicator directly above your center-bottom Gamepad Crossbar so your eyes never leave your character feet.',
        ],
      },
      {
        id: 'psc-tips',
        pillLabel: 'Twist Timing Trick',
        kind: 'tips',
        title: 'Hitting 3-Echo Twists at 150ms Ping',
        bullets: [
          'Watch your built-in Swing Timer + 3-Echo glow: remember ONLY white melee swings store Echoes (Holy Strike & Windfury procs do NOT!).',
          'At 3 Echoes on Seal of Command (with 3.30+ 2H weapon), tap LT + D-Pad Right to swap to Seal of Righteousness (or Seal of Justice in PvP!) right before your next swing lands.',
        ],
      },
      {
        id: 'psc-overlap',
        pillLabel: 'Zero-Overlap Rule',
        kind: 'anti-overlap',
        title: 'Never Run Two Seal Trackers',
        bullets: [
          'Install ONLY Forever Pally Seal Cooldowns OR Unsealed Wrath Tracker (not both), and never try installing unsupported Classic WeakAuras imports.',
        ],
      },
    ],
  },
];

export const doNotInstallBlacklist: AddonSkipRule[] = [
  {
    skipName: 'Keep or Toss: Forever',
    alreadyCoveredBy: 'LootTriage (/lt)',
    reason: 'Both sort lowest-value bag clutter; LootTriage already integrates with your Auctionator prices and protects future Forever quest items.',
  },
  {
    skipName: 'Quest To Speech (QTS) / Forever TTS',
    alreadyCoveredBy: 'Spoken + Spoken Storylines',
    reason: 'Running two voice-over engines causes two narrators to speak simultaneously over NPC quests.',
  },
  {
    skipName: "What's Training? / SkillUp Forever",
    alreadyCoveredBy: 'OneForAll (v5.0+)',
    reason: 'OneForAll already includes upcoming spell unlocks and full profession recipe/material lookup.',
  },
  {
    skipName: 'ForeverUI / MF Nameplates / KuiNameplates',
    alreadyCoveredBy: 'BetterBlizzPlates + DialogueUI + Blizzard_CompactRaidFrames',
    reason: 'Replacing your already-configured nameplate and raid frames causes severe layout & Gamepad UI taint.',
  },
  {
    skipName: 'WeakAuras / ConsolePort / Nova World Buffs',
    alreadyCoveredBy: 'Built-in Cooldown Manager + Native Gamepad UI + ForeverPad',
    reason: 'WeakAuras and Nova World Buffs do not work in WoW: Forever 1.60.1; ConsolePort clashes with Native Gamepad UI.',
  },
];

export const installedAddonConfigs: AddonConfigEntry[] = [
  {
    addonName: 'Questie + QuestieDB (QuestieTrace: disabled)',
    status: 'enabled',
    category: 'Navigation & Quests',
    priorityRank: 1,
    overlapsWith: ['OneForAll Quest Pins', 'RareScanner', 'GatherLite', 'TomTom', 'BtWQuests'],
    settingsInstructions: [
      'PRIMARY MAP & MINIMAP AUTHORITY: Keep World Map & Minimap ! / ? icons ON (QuestieDB is mandatory; keep QuestieTrace OFF).',
      'Disable Questie Auto-Accept/Turn-in so DialogueUI + Spoken play smoothly.',
      'Disable Questie Objective Tracker so Blizzard_ObjectiveTracker stays your single tracker.',
    ],
    tooltipGuides: [
      {
        id: 'questie-settings',
        pillLabel: 'Exact Settings',
        kind: 'settings',
        title: 'Questie Core Settings',
        slashCommands: ['/questie'],
        bullets: [
          'General: Uncheck "Auto Accept Quests" and "Auto Complete Quests" (preserves Spoken voice lore).',
          'Tracker: Uncheck "Enable Questie Tracker" so Blizzard_ObjectiveTracker owns the right side cleanly.',
          'Minimap/Map: Keep Questie icons at 100% scale; optional "Show pins only in discovered areas" for immersion.',
        ],
      },
      {
        id: 'questie-tips',
        pillLabel: 'Tips & Taint Fix',
        kind: 'tips',
        title: 'Gamepad Taint & QuestieDB Synergy',
        slashCommands: ['/reload'],
        bullets: [
          'Native Gamepad Beta (1.60.1) occasionally raises a false blocked-action popup when Questie updates map pins mid-combat: type /reload instead of disabling Questie.',
          'Keep QuestieTrace DISABLED permanently — it is purely a developer debug collector.',
        ],
      },
      {
        id: 'questie-overlap',
        pillLabel: 'Anti-Overlap',
        kind: 'anti-overlap',
        title: 'Rank #1 Authority Rule',
        bullets: [
          'Questie owns ALL ! / ? icons. Turn off OneForAll quest pins and RareScanner discovered pins so your minimap stays razor-clean.',
        ],
      },
    ],
  },
  {
    addonName: 'ForeverQuestTint',
    status: 'enabled',
    category: 'Navigation & Quests',
    overlapsWith: ['Integrates directly atop Questie & DialogueUI'],
    settingsInstructions: [
      'In /fqt: Enable Questie !/? icon tinting + Infinity tag on Forever-exclusive quests.',
    ],
    tooltipGuides: [
      {
        id: 'fqt-settings',
        pillLabel: 'Exact Settings',
        kind: 'settings',
        title: 'ForeverQuestTint Setup (/fqt)',
        slashCommands: ['/fqt'],
        bullets: [
          'Enable "Tint Questie ! and ? map icons" so brand-new Forever quests glow teal on the map.',
          'Enable the Infinity (∞) prefix/tag in the Objective Tracker and teal parchment gradient in quest text.',
        ],
      },
      {
        id: 'fqt-tips',
        pillLabel: 'Lore Tip',
        kind: 'tips',
        title: 'Spotting Forever Exclusives Instantly',
        bullets: [
          'Prioritize teal-tinted Forever quests alongside lowest-level Classic quests—they often award superior Paladin gear (like Library Books or Camping rewards).',
        ],
      },
    ],
  },
  {
    addonName: 'OneForAll (v5.0+)',
    status: 'enabled',
    category: 'Navigation & Quests',
    priorityRank: 2,
    overlapsWith: ['Questie', 'GatherLite', 'Leatrix_Plus', 'AllTheThings'],
    settingsInstructions: [
      'SECONDARY AUTHORITY: In /ofa disable Map/Minimap Quest Pins and Auto-Loot/Auto-Sell; keep Minimap Button Collector, Dungeon Maps, Library Books, and Professions ON.',
    ],
    tooltipGuides: [
      {
        id: 'ofa-settings',
        pillLabel: 'Exact Settings',
        kind: 'settings',
        title: 'OneForAll Setup (/ofa)',
        slashCommands: ['/ofa'],
        bullets: [
          'Map Tab: DISABLE Quest & Objective Pins on World Map and Minimap (yield 100% to Questie).',
          'Automation Tab: DISABLE Auto-Loot, Auto-Sell Gray, Auto-Repair, and Auto-Quest (Leatrix_Plus + LootTriage own these).',
          'Keep ON: Minimap Button Collector (hides 10+ addon buttons into 1 clean button!), Dungeon Atlas, Library Books Tracker, Camping Guide, and Gear Planner.',
        ],
      },
      {
        id: 'ofa-tips',
        pillLabel: 'Completionist Tip',
        kind: 'tips',
        title: 'Best OneForAll Tabs for Paladins',
        bullets: [
          'Check the Library Books tab while leveling through Elwynn, Westfall, and Stormwind so you never miss Brother Paxton / Dalaran tome chains.',
          'Preview dungeon loot tables (Deadmines, Shadowfang Keep, Scarlet Monastery) inside /ofa before queueing LFGForever.',
        ],
      },
      {
        id: 'ofa-overlap',
        pillLabel: 'Anti-Overlap',
        kind: 'anti-overlap',
        title: 'Rank #2 Authority Rule',
        bullets: [
          'Acts purely as your encyclopedia & minimap button drawer—never let it draw quest pins over Questie or vendor items over LootTriage.',
        ],
      },
    ],
  },
  {
    addonName: 'RareScanner',
    status: 'enabled',
    category: 'Navigation & Quests',
    priorityRank: 3,
    overlapsWith: ['Questie', 'Spoken Audio', 'AllTheThings Tooltips', 'TomTom'],
    settingsInstructions: [
      'TERTIARY AUTHORITY: Show skulls ONLY for unkilled Rares & unopened Treasures; disable extra loot tooltips and lower alert chime volume.',
    ],
    tooltipGuides: [
      {
        id: 'rs-settings',
        pillLabel: 'Exact Settings',
        kind: 'settings',
        title: 'RareScanner Clean Setup (/rarescanner)',
        slashCommands: ['/rarescanner'],
        bullets: [
          'Map Options: Enable "Hide already killed/opened icons" so discovered rares never clutter Questie.',
          'Tooltips: DISABLE RareScanner loot/achievement tooltip additions (AllTheThings already handles those).',
          'Sound: Reduce RareScanner alert volume to ~30% or switch to a soft chime so it never cuts over Spoken dialogue.',
        ],
      },
      {
        id: 'rs-tips',
        pillLabel: 'Completionist Tip',
        kind: 'tips',
        title: 'Rare Hunting Without Losing Track',
        bullets: [
          'Click the floating RareScanner button when triggered (or let it auto-set a single TomTom waypoint) to snag bonus green/blue gear and rare silver drops like Gug Fatcandle in Echo Ridge Mine.',
        ],
      },
      {
        id: 'rs-overlap',
        pillLabel: 'Anti-Overlap',
        kind: 'anti-overlap',
        title: 'Rank #3 Authority Rule',
        bullets: [
          'Only surfaces rare skulls/chests that are still uncollected—yields visually to Questie pins and TomTom arrow routing.',
        ],
      },
    ],
  },
  {
    addonName: 'BtWQuests + BtWQuestsClassic',
    status: 'enabled',
    category: 'Navigation & Quests',
    overlapsWith: ['Questie', 'OneForAll'],
    settingsInstructions: [
      'Tuck minimap button into OneForAll Collector; use /btwquests only as a chain flowchart.',
    ],
    tooltipGuides: [
      {
        id: 'btwq-settings',
        pillLabel: 'Settings & Tips',
        kind: 'settings',
        title: 'BtWQuests Flowchart Usage (/btwquests)',
        slashCommands: ['/btwquests'],
        bullets: [
          'Hide its standalone minimap icon inside OneForAll Button Collector.',
          'Open /btwquests whenever an iconic Classic chain (e.g., Missing Diplomat, Defias Brotherhood, Verigan\'s Fist) stops appearing—it reveals the exact missing breadcrumb NPC.',
        ],
      },
      {
        id: 'btwq-overlap',
        pillLabel: 'Anti-Overlap',
        kind: 'anti-overlap',
        title: 'BtWQuests vs ForeverQuestFilter',
        bullets: [
          'BtWQuestsClassic covers Vanilla chains visually; pair with ForeverQuestFilter + ForeverQuestTint for custom Forever-only chains.',
        ],
      },
    ],
  },
  {
    addonName: 'TomTom',
    status: 'enabled',
    category: 'Navigation & Quests',
    overlapsWith: ['Questie / RareScanner Waypoint Arrows'],
    settingsInstructions: [
      'Route Questie, RareScanner, and ForeverQuestFilter into ONE shared Crazy Arrow and hide the floating coord block.',
    ],
    tooltipGuides: [
      {
        id: 'tt-settings',
        pillLabel: 'Exact Settings',
        kind: 'settings',
        title: 'TomTom Controller Setup (/tomtom)',
        slashCommands: ['/tomtom', '/way'],
        bullets: [
          'Hide the TomTom Coordinate Block (or dock it cleanly beneath the minimap) so controller HUD stays minimal.',
          'Enable "Closest waypoint" arrow mode so pushing multiple waypoints from ForeverQuestFilter automatically steers you to the nearest quest next.',
        ],
      },
      {
        id: 'tt-overlap',
        pillLabel: 'Anti-Overlap',
        kind: 'anti-overlap',
        title: 'Single Crazy Arrow Rule',
        bullets: [
          'Ensure only TomTom draws a directional screen arrow—disable duplicate tracking arrows in other addons.',
        ],
      },
    ],
  },
  {
    addonName: 'GatherLite + ForeverFishing (v0.9.300)',
    status: 'enabled',
    category: 'Navigation & Quests',
    overlapsWith: ['Questie', 'RareScanner'],
    settingsInstructions: [
      'GatherLite: Minimap nodes ON only for active Mining/Herbalism at 10-12px (65% opacity); World Map pins OFF while questing. ForeverFishing: Enable One-Button Gamepad Fishing.',
    ],
    tooltipGuides: [
      {
        id: 'gl-settings',
        pillLabel: 'GatherLite Setup',
        kind: 'settings',
        title: 'GatherLite Clean Map Config',
        bullets: [
          'Disable World Map resource icons during questing so Questie pins remain unobstructed.',
          'Keep Minimap icons ON only for your trained profession (Mining / Skinning) at 10–12px size and 65% opacity.',
        ],
      },
      {
        id: 'ff-tips',
        pillLabel: 'ForeverFishing Gamepad Tip',
        kind: 'tips',
        title: 'Controller One-Button Fishing & Master Chef',
        bullets: [
          'Enable ForeverFishing\'s True One-Button Fishing + Auto-Lure so you can fish comfortably on the GameSir Nova 2 Lite without ever trying to mouse-click a tiny bobber!',
          'Use its built-in One-Click Campfire & Cooking panel when turning your Northshire Stringy Wolf Meat into +5% Kill XP food.',
        ],
      },
    ],
  },
  {
    addonName: 'AllTheThings + Auctionator',
    status: 'enabled',
    category: 'Economy & Loot',
    overlapsWith: ['Tooltip height inflation'],
    settingsInstructions: [
      'Set AllTheThings Tooltip Mode to COMPACT (hold Shift/Ctrl to expand); keep Auctionator AH/Vendor price lines ON.',
    ],
    tooltipGuides: [
      {
        id: 'att-settings',
        pillLabel: 'Tooltip Anti-Bloat',
        kind: 'anti-overlap',
        title: 'Compact Controller Tooltips (/att)',
        slashCommands: ['/att'],
        bullets: [
          'In /att -> Tooltips: Enable "Compact" and require holding a modifier key to show full multi-line drop source lists.',
          'Enable Completionist tracking for Quests, Recipes, Achievements, and Appearances while keeping AH pricing via Auctionator.',
        ],
      },
      {
        id: 'auc-tips',
        pillLabel: 'Gold Tip',
        kind: 'tips',
        title: 'Auctionator + LootTriage Combo',
        bullets: [
          'Visit the Stormwind Auction House periodically and click "Full Scan" in Auctionator—LootTriage reads those live prices so you never vendor a 50-silver green or rare recipe!',
        ],
      },
    ],
  },
  {
    addonName: 'Leatrix_Plus + LootTriage (v1.2.4)',
    status: 'enabled',
    category: 'Economy & Loot',
    overlapsWith: ['Auto-loot / junk selling / auto-quest'],
    settingsInstructions: [
      'Leatrix_Plus (/ltp): Faster Auto-Loot, Auto-Sell Gray, Auto-Repair, Max Camera Zoom ON; Auto-Quest OFF! LootTriage (/lt): Keep future Forever quest items ON.',
    ],
    tooltipGuides: [
      {
        id: 'ltp-settings',
        pillLabel: 'Leatrix & LootTriage',
        kind: 'settings',
        title: 'Zero-Conflict Automation (/ltp & /lt)',
        slashCommands: ['/ltp', '/lt'],
        bullets: [
          'Leatrix_Plus (/ltp): Enable Faster Auto-Loot, Auto-Sell Junk, Auto-Repair, and Hide Gryphons if desired. KEEP "Automate Quests" OFF so Spoken plays!',
          'LootTriage (/lt): Enable "Protect future quest items" (even for unaccepted quests like Goretusk Liver!), enable Auctionator prices, and run Bag Sort to push cheapest trash to the bottom-right slot.',
        ],
      },
      {
        id: 'lt-overlap',
        pillLabel: 'Anti-Overlap',
        kind: 'anti-overlap',
        title: 'Preventing Automation Wars',
        bullets: [
          'OneForAll auto-sell & auto-loot MUST stay OFF so Leatrix_Plus and LootTriage never fight over vendor windows.',
        ],
      },
    ],
  },
  {
    addonName: 'ForeverChronicle (+ Modules; esES: disabled)',
    status: 'enabled',
    category: 'Lore & Immersion',
    overlapsWith: ['AutoBiographer', 'CleanPhotoModeForever'],
    settingsInstructions: [
      'PRIMARY JOURNAL (/fc): Keep Adventures, Kalimdor, and EasternKingdoms enabled; keep esES disabled.',
    ],
    tooltipGuides: [
      {
        id: 'fc-settings',
        pillLabel: 'Settings & Tips',
        kind: 'settings',
        title: 'ForeverChronicle Setup (/fc)',
        slashCommands: ['/fc'],
        bullets: [
          'Keep ForeverChronicle updated via CurseForge so beta GetAuraDataByIndex taint fixes stay active.',
          'Keep ForeverChronicle_esES disabled (unused Spanish module).',
          'Use ForeverChronicle as your primary zone-map replay & milestone screenshot journal.',
        ],
      },
      {
        id: 'fc-overlap',
        pillLabel: 'Anti-Overlap',
        kind: 'anti-overlap',
        title: 'Single Screenshot Owner',
        bullets: [
          'Let ForeverChronicle take milestone screenshots while disabling AutoBiographer auto-screenshots to prevent mid-combat lag spikes.',
        ],
      },
    ],
  },
  {
    addonName: 'AutoBiographer + CleanPhotoModeForever',
    status: 'enabled',
    category: 'Lore & Immersion',
    overlapsWith: ['ForeverChronicle screenshots & chat spam'],
    settingsInstructions: [
      'Disable Auto-Screenshots & Chat Milestones in AutoBiographer; keep Unit Kill History Tooltips & Forever Content Indicators ON.',
    ],
    tooltipGuides: [
      {
        id: 'ab-settings',
        pillLabel: 'Anti-Overlap & Tips',
        kind: 'anti-overlap',
        title: 'Keeping AutoBiographer Lightweight',
        bullets: [
          'Turn OFF AutoBiographer Automatic Screenshots and Chat Milestone broadcasts (ForeverChronicle owns screenshots).',
          'KEEP ON: Unit Kill History Tooltips (shows how many Kobolds/Wolves/Horde you have slain on hover!), Campfire statistics, and Forever Content Indicators.',
          'Use CleanPhotoModeForever manually whenever posing Kinqxelyoz at scenic landmarks.',
        ],
      },
    ],
  },
  {
    addonName: 'DialogueUI + Spoken (All Packs + Contributions)',
    status: 'enabled',
    category: 'Lore & Immersion',
    overlapsWith: ['Leatrix_Plus auto-questing', 'RareScanner / DBM sound'],
    settingsInstructions: [
      'DialogueUI: Enable Gamepad navigation & disable auto-turn-in. Spoken (/sp settings): Queue mode ON; disable missing-line collection unless uploading.',
    ],
    tooltipGuides: [
      {
        id: 'sp-settings',
        pillLabel: 'Exact Settings',
        kind: 'settings',
        title: 'DialogueUI + Spoken Setup (/sp settings)',
        slashCommands: ['/sp settings'],
        bullets: [
          'DialogueUI: Enable Controller/Gamepad Navigation, Dynamic Camera Zoom, and Background Blur (auto-syncs with Spoken!).',
          'Spoken: Enable Audio Queue Mode so consecutive quest pages never overlap.',
          'SpokenContributions: Turn OFF "Collect Missing Lines" in /sp settings if you want leaner SavedVariables unless contributing to spoken.quest.',
        ],
      },
      {
        id: 'sp-tips',
        pillLabel: 'Dec 2026 Voice Warning',
        kind: 'anti-overlap',
        title: 'Prevent Generic Voice Downgrades',
        bullets: [
          'NEVER install Quest To Speech (QTS) or Forever TTS alongside Spoken.',
          'Before updating Spoken core files on CurseForge, verify all Spoken*Audio packs (Alliance, Shared, Places, Bosses, Readables) match version compatibility so voices do not revert to generic fallback.',
        ],
      },
    ],
  },
  {
    addonName: 'Narcissus (+ Modules; GamePad: disabled)',
    status: 'enabled',
    category: 'Lore & Immersion',
    overlapsWith: ['Native Gamepad UI (Narcissus_GamePad MUST stay disabled)'],
    settingsInstructions: [
      'Keep Narcissus_GamePad DISABLED forever; use Narcissus strictly for Photo Mode, Barbershop, Achievements, and BagFilter.',
    ],
    tooltipGuides: [
      {
        id: 'nar-overlap',
        pillLabel: 'Critical Gamepad Guard',
        kind: 'anti-overlap',
        title: 'Why Narcissus_GamePad Stays Disabled',
        bullets: [
          'Enabling Narcissus_GamePad causes binding and cursor focus clashes with WoW: Forever\'s Native Gamepad UI.',
          'Tuck Narcissus\'s minimap button inside OneForAll Button Collector and open Character Model/Photo Studio whenever inspecting gear transmog/poses.',
        ],
      },
    ],
  },
  {
    addonName: 'BetterBlizzPlates (v2.1.6+ / 2.2.6d)',
    status: 'enabled',
    category: 'Combat & UI',
    overlapsWith: ['Default Blizzard nameplates'],
    settingsInstructions: [
      'Enable Target Highlight Glow, Class/Spec Icons, and Totem Indicator; pair with /console nameplateMaxDistance 41.',
    ],
    tooltipGuides: [
      {
        id: 'bbp-tips',
        pillLabel: 'Controller & PvP Tips',
        kind: 'tips',
        title: 'Optimizing BetterBlizzPlates for Gamepad Ret',
        slashCommands: ['/bbp', '/console nameplateMaxDistance 41'],
        bullets: [
          'Increase Current Target scale/glow brightness so RB directional cone-targeting is unmistakable in crowded BG clashes.',
          'Enable Totem Indicator icons (Earthbind, Grounding, Tremor) — huge Ret PvP edge against Shamans.',
          'Keep Friendly Nameplates slim/clean so Manners detects nearby allies without blocking your screen.',
        ],
      },
    ],
  },
  {
    addonName: 'DBM Suite (All Forever/Vanilla/PvP/VPVEM Modules) + GTFO',
    status: 'enabled',
    category: 'Combat & UI',
    overlapsWith: ['SpokenBossesAudio sound channels'],
    settingsInstructions: [
      'Keep DBM-VPVEM, Party-Forever/Vanilla, PvP, Raids-Vanilla, Azeroth & GTFO ON; balance voice volume below SpokenBossesAudio.',
    ],
    tooltipGuides: [
      {
        id: 'dbm-tips',
        pillLabel: 'Dungeon & BG Tips',
        kind: 'tips',
        title: 'DBM + GTFO Layout & Audio Balance',
        slashCommands: ['/dbm', '/gtfo'],
        bullets: [
          'Anchor DBM Huge Bars cleanly above your Gamepad Crossbar in /dbm so boss timers sit right in your peripheral sightline.',
          'Lower DBM-VPVEM spoken alert volume slightly if it overlaps SpokenBossesAudio lore intros.',
          'GTFO saves lives when distracted by controller movement in ground AoE hazards.',
        ],
      },
    ],
  },
  {
    addonName: 'FiveSecondRule + Blizzard_CompactRaidFrames + Blizzard_ObjectiveTracker + LFGForever',
    status: 'enabled',
    category: 'Combat & UI',
    overlapsWith: ['Questie Tracker vs Blizzard_ObjectiveTracker'],
    settingsInstructions: [
      'Embed FiveSecondRule (/fsr) on your Player Mana Bar; use LFGForever (/lfg) for groups and Blizzard Built-in Cooldown Manager & Swing Timer.',
    ],
    tooltipGuides: [
      {
        id: 'fsr-tips',
        pillLabel: 'Mana & Group Tips',
        kind: 'tips',
        title: '5SR Mana Weaving & LFGForever (/fsr & /lfg)',
        slashCommands: ['/fsr', '/lfg'],
        bullets: [
          'Paladin Mana Trick: Cast Holy Light / Seal / Consecration right as a 5SR tick resets so Spirit regeneration kicks back in cleanly between pulls.',
          'LFGForever (/lfg) filters dungeon runs by Role (Ret DPS / Prot Tank at Lv 40 Dual Spec), playstyle, and guild/friend priority.',
          'Always rely on Blizzard Options -> Advanced Options -> Cooldown Manager & Swing Timer alongside Forever Pally Seal Cooldowns rather than third-party WeakAuras clones.',
        ],
      },
    ],
  },
  {
    addonName: '!BugGrabber + BugSack (!Swatter & !ImprovedErrorFrame: disabled)',
    status: 'enabled',
    category: 'Combat & UI',
    overlapsWith: ['!Swatter', '!ImprovedErrorFrame'],
    settingsInstructions: [
      'Keep !BugGrabber + BugSack ON and !Swatter / !ImprovedErrorFrame OFF so errors trap silently without mid-fight freezes.',
    ],
    tooltipGuides: [
      {
        id: 'bugsack-tips',
        pillLabel: 'Taint Diagnostics',
        kind: 'anti-overlap',
        title: 'Zero-Popup Error Handling (/bugsack)',
        slashCommands: ['/bugsack', '/reload'],
        bullets: [
          'Never re-enable !Swatter or !ImprovedErrorFrame—they conflict with BugSack and steal controller focus mid-combat.',
          'Tuck the BugSack icon into OneForAll Button Collector and check it calmly in town after fights.',
        ],
      },
    ],
  },
];