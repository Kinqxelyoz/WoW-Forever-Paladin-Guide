import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeBracketSummary,
  computeOverallStats,
  filterAddonConfigs,
  isBracketSpoilerSealed,
  parseLoreSegments,
  revealBracketId,
  toggleStepId,
} from './chronicleLogic';
import { completionistBrackets } from '../data/completionistBracketsData';
import { installedAddonConfigs } from '../data/setupGuideData';
import { loreDictionary } from '../data/loreDictionary';
import { warcraftForeverTimeline } from '../data/warcraftLoreData';

test('parseLoreSegments extracts [[term_key]] markers cleanly', () => {
  const segments = parseLoreSegments(
    'Before [[holy_light]] met [[void]], [[northshire_abbey]] did not exist.'
  );
  assert.deepEqual(segments, [
    { type: 'text', value: 'Before ' },
    { type: 'term', key: 'holy_light' },
    { type: 'text', value: ' met ' },
    { type: 'term', key: 'void' },
    { type: 'text', value: ', ' },
    { type: 'term', key: 'northshire_abbey' },
    { type: 'text', value: ' did not exist.' },
  ]);
});

test('every [[term_key]] in warcraftForeverTimeline exists in loreDictionary', () => {
  for (const era of warcraftForeverTimeline) {
    const texts = [
      ...era.summaryParagraphs,
      ...(era.humanPaladinConnection ? [era.humanPaladinConnection] : []),
    ];
    for (const text of texts) {
      const segments = parseLoreSegments(text);
      for (const seg of segments) {
        if (seg.type === 'term') {
          assert.ok(
            loreDictionary[seg.key],
            `Missing loreDictionary entry for [[${seg.key}]] in era ${era.id}`
          );
        }
      }
    }
  }
});

test('timeline strictly omits Human/Paladin connections before Era III', () => {
  const era1 = warcraftForeverTimeline.find((e) => e.id === 'era-1-cosmos');
  const era2 = warcraftForeverTimeline.find((e) => e.id === 'era-2-sundering');
  const era3 = warcraftForeverTimeline.find((e) => e.id === 'era-3-arathor');
  assert.equal(era1?.humanPaladinConnection, undefined);
  assert.equal(era2?.humanPaladinConnection, undefined);
  assert.ok(era3?.humanPaladinConnection);
});

test('spoiler gate stays open for lv-1-5 and sealed for lv-6-10 onward until revealed', () => {
  const b1 = completionistBrackets[0];
  const b2 = completionistBrackets[1];
  assert.equal(b1.id, 'lv-1-5');
  assert.equal(b2.id, 'lv-6-10');

  assert.equal(isBracketSpoilerSealed(b1, []), false);
  assert.equal(isBracketSpoilerSealed(b2, []), true);

  const revealed = revealBracketId([], 'lv-6-10');
  assert.equal(isBracketSpoilerSealed(b2, revealed), false);
});

test('checklist toggle and overall stats stay synced', () => {
  const b1 = completionistBrackets[0];
  assert.ok(b1.steps.length >= 9);

  let completed: string[] = [];
  completed = toggleStepId(completed, b1.steps[0].id);
  completed = toggleStepId(completed, b1.steps[1].id);

  const summary = computeBracketSummary(b1, completed, []);
  assert.equal(summary.completed, 2);
  assert.equal(summary.total, b1.steps.length);
  assert.equal(summary.percent, Math.round((2 / b1.steps.length) * 100));

  const overall = computeOverallStats(completionistBrackets, completed);
  assert.equal(overall.completed, 2);
  assert.equal(overall.total, b1.steps.length);

  completed = toggleStepId(completed, b1.steps[0].id);
  assert.equal(computeOverallStats(completionistBrackets, completed).completed, 1);
});

test('addon priority hierarchy Questie > OneForAll > RareScanner is enforced', () => {
  const questie = installedAddonConfigs.find((a) => a.priorityRank === 1);
  const oneForAll = installedAddonConfigs.find((a) => a.priorityRank === 2);
  const rareScanner = installedAddonConfigs.find((a) => a.priorityRank === 3);

  assert.ok(questie?.addonName.includes('Questie'));
  assert.ok(oneForAll?.addonName.includes('OneForAll'));
  assert.ok(rareScanner?.addonName.includes('RareScanner'));

  const filtered = filterAddonConfigs(installedAddonConfigs, 'Lore & Immersion', 'Narcissus');
  assert.equal(filtered.length, 1);
});
