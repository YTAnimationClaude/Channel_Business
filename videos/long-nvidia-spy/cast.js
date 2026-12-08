// Cast for the long-form video "Nvidia, Singapore and the Spy Nobody Can Prove".
// Jensen Huang and President Trump are loose caricatures (public figures in their public roles). Everyone else is a
// generic person named by role. The former Megaspeed executive from the newspaper reports is NEVER drawn: she is a
// private person who has not been charged with anything (an empty chair, a closed door or a blank silhouette card at most).
import { C } from '../../engine/core.js';
export { trump } from './props/trump.js';

export const jensen = { skin: C.skin1, hair: 'side', hairColor: '#c9c6c0', glasses: 'rect', outfit: { type: 'jacket', color: '#2a2932', shirt: '#4b4a55' } };
export const kress = { skin: C.skin1, hair: 'bob', hairColor: '#b98a4a', outfit: { type: 'suit', color: '#3d5a80', shirt: '#fbf8f0' } };          // finance chief, interim CEO
export const official = { skin: C.skin2, hair: 'short', hairColor: '#8d8a86', outfit: { type: 'suit', color: '#34446a', tie: C.red } };              // Washington official (2022 rules; also the Treasury line)
export const sales = { skin: C.skin3, hair: 'curly', hairColor: '#1c1b22', outfit: { type: 'shirt', color: '#76b82a' } };                             // Nvidia sales person
export const analyst = { skin: C.skin2, hair: 'bun', hairColor: '#6b4226', glasses: 'round', outfit: { type: 'suit', color: '#6a4c7a', shirt: '#fbf8f0' } }; // Wall Street analyst
export const clerk = { skin: C.skin1, hair: 'parted', hairColor: '#3a3942', glasses: 'rect', outfit: { type: 'shirt', color: '#d8c7a6', tie: '#5b5a60' } };   // accounts / customs clerk (two scenes, same face)
export const inspector = { skin: C.skin4, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'jacket', color: '#3f5a4a', shirt: '#e9e4d8' } };      // US export inspector
export const manager = { skin: C.skin1, hair: 'spiky', hairColor: '#1c1b22', outfit: { type: 'shirt', color: '#4a7fc1' } };                           // site manager / shipper
export const agentA = { skin: C.skin3, hair: 'short', hairColor: '#3a3942', outfit: { type: 'suit', color: '#2a2932', tie: '#34446a' } };             // intelligence analyst one
export const agentB = { skin: C.skin1, hair: 'bob', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'suit', color: '#4b4f58', shirt: '#fbf8f0' } }; // intelligence analyst two
export const lawyer = { skin: C.skin2, hair: 'side', hairColor: '#6b4226', outfit: { type: 'suit', color: '#24305a', tie: '#8a3a34' } };               // the Attorney General (generic)
export const director = { skin: C.skin2, hair: 'bob', hairColor: '#c9c6c0', outfit: { type: 'suit', color: '#5a311d', shirt: '#fbf8f0' } };            // board member one
export const director2 = { skin: C.skin1, hair: 'bald', hairColor: '#8d8a86', moustache: true, outfit: { type: 'suit', color: '#3a3942', tie: '#76b82a' } }; // board member two
export const senator = { skin: C.skin1, hair: 'bob', hairColor: '#d9c9a8', glasses: 'round', outfit: { type: 'suit', color: '#7a2a3a', shirt: '#fbf8f0' } };  // senator one (generic)
export const senator2 = { skin: C.skin2, hair: 'parted', hairColor: '#8d8a86', outfit: { type: 'suit', color: '#24305a', tie: C.red } };               // senator two (generic)
const SK = [C.skin1, C.skin2, C.skin3, C.skin4], HR = ['short', 'curly', 'bob', 'spiky', 'bun', 'parted', 'bald'], HC = ['#1c1b22', '#6b4226', '#c9772f', '#e2b33c', '#3a3942'];
const OC = [C.blue, C.teal, C.orange, C.purple, C.red, C.green, C.grey3], OT = ['shirt', 'tee', 'hoodie', 'shirt', 'suit'];
export const extra = (i) => ({ skin: SK[i % 4], hair: HR[(i * 3 + 1) % 7], hairColor: HC[(i * 2) % 5], glasses: i % 4 === 1 ? 'round' : false, outfit: { type: OT[i % 5], color: OC[(i * 5 + 2) % 7] } });
