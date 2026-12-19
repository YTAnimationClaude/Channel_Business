// Camera helper for "spacex-75-billion-ipo": zooms about the frame point (fx, fy) without moving it; dx/dy pan.
import { W, H, cam } from '../../../engine/core.js';
export const zcam = (o, ...kids) => cam({ zoom: o.zoom, fx: o.fx, fy: o.fy, rot: o.rot, dx: o.fx - W / 2 + (o.dx || 0), dy: o.fy - H / 2 + (o.dy || 0) }, ...kids);
