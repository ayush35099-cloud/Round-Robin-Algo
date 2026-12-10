import assert from 'node:assert/strict';
import test from 'node:test';
import { buildProcessColorMap } from '../src/utils/ganttColors.js';

test('buildProcessColorMap assigns consistent colours per process and detects CPU idle', () => {
  const timeline = [
    { processId: 'IDLE', startTime: 0, endTime: 3, duration: 3, isIdle: true },
    { processId: 'P1', startTime: 3, endTime: 5, duration: 2, isIdle: false },
    { processId: 'P2', startTime: 5, endTime: 7, duration: 2, isIdle: false },
    { processId: 'P1', startTime: 7, endTime: 9, duration: 2, isIdle: false },
  ];

  const { colorMap, legendItems, hasIdle } = buildProcessColorMap(timeline);

  assert.equal(hasIdle, true);
  assert.equal(legendItems.length, 2);
  assert.equal(legendItems[0].processId, 'P1');
  assert.equal(legendItems[1].processId, 'P2');
  assert.notDeepEqual(colorMap.P1, colorMap.P2);
});
