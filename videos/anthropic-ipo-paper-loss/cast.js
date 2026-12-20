// Cast for "anthropic-ipo-paper-loss". Dario Amodei, Anthropic's CEO, as the channel's loose caricature (dark curly hair,
// rectangular glasses, blue shirt; the same config as in the earlier Anthropic videos). Everyone else is generic:
// an accountant with a green visor (props/sets.js visor()), traders on the exchange floor, Anthropic staff.
import { C } from '../../engine/core.js';

export const dario = { skin: C.skin1, hair: 'curly', hairColor: '#3b2a22', glasses: 'rect', outfit: { type: 'shirt', color: '#5d7fa8' } };
export const accountant = { skin: C.skin2, hair: 'bald', hairColor: '#6a4a36', glasses: 'round', moustache: true, outfit: { type: 'shirt', color: '#f1ede2', tie: '#3f8a55' } };
export const traders = [
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'jacket', color: '#3d6fd0', shirt: '#fbf8f0' } },
  { skin: C.skin1, hair: 'bob', hairColor: '#c98a4a', outfit: { type: 'jacket', color: '#3d6fd0', shirt: '#fbf8f0' } },
  { skin: C.skin4, hair: 'bald', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'jacket', color: '#3d6fd0', shirt: '#fbf8f0' } },
  { skin: C.skin2, hair: 'parted', hairColor: '#5a4636', outfit: { type: 'suit', color: '#2a2f3d', shirt: '#fbf8f0', tie: C.red } },
  { skin: C.skin1, hair: 'spiky', hairColor: '#e0b860', outfit: { type: 'jacket', color: '#3d6fd0', shirt: '#fbf8f0' } },
];
export const staff = [
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'hoodie', color: C.teal } },
  { skin: C.skin2, hair: 'bun', hairColor: '#7a4a2c', glasses: 'round', outfit: { type: 'tee', color: C.yellow } },
  { skin: C.skin4, hair: 'spiky', hairColor: '#1c1b22', outfit: { type: 'plaid', color: C.red } },
];
