// Cast for "spacex-75-billion-ipo". Elon Musk keeps the channel's look from spacex-fourth-launch (short dark-brown
// hair, dark blazer over a white tee) so viewers know him again; the investors and bankers are generic.
import { C } from '../../engine/core.js';

export const musk = { skin: C.skin1, hair: 'short', hairColor: '#4a3220', outfit: { type: 'jacket', color: '#2e3445', shirt: '#f1ece0' } };
// investors queuing with money: suits, a hoodie (a retail buyer), a cardigan-style shirt
export const investors = [
  { skin: C.skin2, hair: 'parted', hairColor: '#3a2a22', glasses: 'rect', outfit: { type: 'suit', color: '#2c4a78', tie: C.red } },
  { skin: C.skin3, hair: 'bun', hairColor: '#1c1b22', outfit: { type: 'suit', color: '#5b5a60', tie: '#fbf8f0' } },
  { skin: C.skin1, hair: 'side', hairColor: '#c98a4a', outfit: { type: 'hoodie', color: C.teal } },
  { skin: C.skin4, hair: 'short', hairColor: '#1c1b22', glasses: 'round', outfit: { type: 'suit', color: '#3a3942', tie: C.yellow } },
  { skin: C.skin2, hair: 'bob', hairColor: '#7a3b26', outfit: { type: 'shirt', color: '#e9e4d8' } },
  { skin: C.skin1, hair: 'bald', hairColor: '#8d8a86', beard: true, outfit: { type: 'suit', color: '#22305e', tie: C.green } },
];
export const banker = { skin: C.skin2, hair: 'parted', hairColor: '#8d8a86', glasses: 'rect', outfit: { type: 'suit', color: '#24305a', tie: '#d4352c' } };
