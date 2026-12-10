/**
 * Restrained, accessible editorial palette harmonizing with Sandy White (#F4F1EA)
 * and Deep Olive (#3D4D39).
 */
const PROCESS_PALETTE = [
  { background: '#3D4D39', text: '#F4F1EA', border: '#29362B' },
  { background: '#4A635D', text: '#FAF9F5', border: '#354843' },
  { background: '#8C5B3C', text: '#FAF9F5', border: '#6A432B' },
  { background: '#66745F', text: '#FAF9F5', border: '#4D5847' },
  { background: '#5D4B3E', text: '#F4F1EA', border: '#44362C' },
  { background: '#4B5768', text: '#FAF9F5', border: '#36404D' },
  { background: '#776B45', text: '#FAF9F5', border: '#595032' },
  { background: '#29362B', text: '#F4F1EA', border: '#1B241C' },
];

export const IDLE_STYLE = {
  background:
    'repeating-linear-gradient(-45deg, transparent, transparent 6px, rgba(136, 135, 127, 0.16) 6px, rgba(136, 135, 127, 0.16) 12px)',
  text: 'var(--text-muted)',
  border: 'var(--border-strong)',
};

/**
 * Builds a deterministic colour mapping for every process in the timeline.
 */
export function buildProcessColorMap(timeline = []) {
  const colorMap = {};
  const legendItems = [];
  let hasIdle = false;
  let paletteIndex = 0;

  for (const segment of timeline) {
    if (segment.isIdle) {
      hasIdle = true;
      continue;
    }

    if (!colorMap[segment.processId]) {
      const style = PROCESS_PALETTE[paletteIndex % PROCESS_PALETTE.length];
      colorMap[segment.processId] = style;
      legendItems.push({
        processId: segment.processId,
        style,
      });
      paletteIndex += 1;
    }
  }

  return { colorMap, legendItems, hasIdle };
}
