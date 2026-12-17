// Dev entry: a props and cast sheet (not part of the video).
import { makeVideo } from '../../engine/video.js';
import { W, H, C, at, rect, text } from '../../engine/core.js';
import { person, idle } from '../../engine/character.js';
import { knight, knight83, carolyn, carolyn83Cfg } from './cast.js';
import { swooshSketch, sketchSheet, runningShoe, shoeBox, invoice, ringBox, shareEnvelope, deadlineCalendar, draftingTable, blankSpot, pencil } from './props/items.js';
import { classroomSet, hallwaySet, studioSet, shoeOffice, trackSet, partySet, studentRow } from './props/sets.js';

const sets = [classroomSet, hallwaySet, studioSet, shoeOffice, trackSet, partySet];
export default ({ script, timings }) => makeVideo({ script, timings, scenes: [
  { id: 'cast', from: 0, captions: false, render: (t) => rect(-10, -10, W + 20, H + 20, { fill: '#e9e2d2' }) +
    at({ x: 200, y: 700, s: 1.1 }, person(knight, { ...idle(t, 1), mood: 'happy' })) +
    at({ x: 520, y: 700, s: 1.1 }, carolyn({ ...idle(t, 2), mood: 'neutral', armR: 'chin' })) +
    at({ x: 840, y: 700, s: 1.1 }, person(knight83, { ...idle(t, 3), mood: 'smug' })) +
    at({ x: 200, y: 1400, s: 1.0 }, carolyn({ ...idle(t, 4), mood: 'surprised' }, carolyn83Cfg)) +
    at({ x: 700, y: 900, s: 0.8 }, swooshSketch({ p: 1 })) +
    at({ x: 620, y: 1150 }, runningShoe({ w: 440, side: at({ s: 0.5 }, swooshSketch({})) })) +
    at({ x: 900, y: 1400 }, shoeBox({ mark: blankSpot() })) +
    at({ x: 520, y: 1500, s: 0.7 }, ringBox({})) +
    at({ x: 820, y: 1700, s: 0.6 }, shareEnvelope({})) +
    at({ x: 420, y: 1750, s: 0.5 }, invoice({})) +
    at({ x: 150, y: 1750, s: 0.5 }, deadlineCalendar({ crossed: 9, ring: 12 })) +
    at({ x: 900, y: 200 }, sketchSheet({ kind: 'star', cross: 1 })) + at({ x: 500, y: 200, r: 150 }, pencil({})) },
  ...sets.map((f, i) => ({ id: 'set' + i, from: 1 + i, captions: false, render: (t) => f({ t }) + (i === 0 ? studentRow({ t }) : '') + (i === 2 ? at({ x: 540, y: 1350 }, draftingTable({ top: at({ s: 0.9 }, swooshSketch({})) })) : '') })),
] });
