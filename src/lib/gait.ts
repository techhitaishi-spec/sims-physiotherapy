/** Joint angles over one walking cycle, every 10%, close to published averages for normal adult gait. */
const HIP = [30, 26, 18, 8, -2, -10, -8, 8, 23, 32, 30], KNEE = [5, 17, 18, 12, 7, 10, 33, 60, 55, 22, 5], ANKLE = [0, -5, 3, 7, 10, 7, -17, -10, 0, 1, 0];
export const THIGH = 76, SHANK = 72, STRIDE = 196;

const at = (table: number[], phase: number) => {
  const p = (((phase % 1) + 1) % 1) * 10, i = Math.floor(p), t = p - i, s = t * t * (3 - 2 * t);
  return table[i] + (table[Math.min(10, i + 1)] - table[i]) * s;
};
const turn = (deg: number, x: number, y: number) => { const r = (deg * Math.PI) / 180; return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]; };

function leg(phase: number) {
  const hip = -at(HIP, phase), knee = at(KNEE, phase), ankle = -at(ANKLE, phase);
  const k = turn(hip, 0, THIGH), a = turn(hip + knee, 0, SHANK), heel = turn(hip + knee + ankle, -11, 13), toe = turn(hip + knee + ankle, 30, 13);
  return { hip, knee, ankle, low: k[1] + a[1] + Math.max(heel[1], toe[1]) };
}
const f = (n: number) => n.toFixed(2);

/** SVG transforms for every joint. The lowest foot always rests on the ground, which gives the natural rise and fall. */
export function pose(phase: number): Record<string, string> {
  const near = leg(phase), far = leg(phase + 0.5), swing = Math.cos(2 * Math.PI * phase);
  return {
    body: `translate(0 ${f(THIGH + SHANK + 13 - Math.max(near.low, far.low))})`,
    hipN: `rotate(${f(near.hip)})`, kneeN: `translate(0 ${THIGH}) rotate(${f(near.knee)})`, ankleN: `translate(0 ${SHANK}) rotate(${f(near.ankle)})`,
    hipF: `rotate(${f(far.hip)})`, kneeF: `translate(0 ${THIGH}) rotate(${f(far.knee)})`, ankleF: `translate(0 ${SHANK}) rotate(${f(far.ankle)})`,
    armN: `translate(-1 -104) rotate(${f(24 * swing + 2)})`, elbowN: `translate(0 52) rotate(${f(-24 + 12 * swing)})`,
    armF: `translate(-1 -104) rotate(${f(-24 * swing + 2)})`, elbowF: `translate(0 52) rotate(${f(-24 - 12 * swing)})`,
  };
}
export const phaseName = (phase: number) => { const p = ((phase % 1) + 1) % 1; return p < 0.12 ? "Heel strike" : p < 0.45 ? "Mid stance" : p < 0.66 ? "Toe off" : "Swing"; };
