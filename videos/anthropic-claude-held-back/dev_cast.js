import { makeVideo } from '../../engine/video.js';
import { at, bg } from '../../engine/core.js';
import { person } from '../../engine/character.js';
import { chatBot, launchButton, officeSet } from './props/sets.js';
import { dario, daniela, team } from './cast.js';
export default ({ script, timings }) => makeVideo({ script, timings, captions: false, scenes: [{ id: 'c', from: 0, render: (t) =>
  officeSet({ t }) + at({ x: 200, y: 1300, s: 1.5 }, person(dario, { mood: 'happy', armR: 'point' })) + at({ x: 520, y: 1300, s: 1.5 }, person(daniela, { mood: 'neutral' })) +
  at({ x: 840, y: 1300 }, chatBot({ t, glow: 0.8 })) + at({ x: 200, y: 1800, s: 0.8 }, person(team[0], {})) + at({ x: 450, y: 1800, s: 0.8 }, person(team[1], {})) + at({ x: 700, y: 1800, s: 0.8 }, person(team[2], {})) + at({ x: 950, y: 1800, s: 0.8 }, launchButton({ glow: 1 })) }] });
