// ARA 1741 Squash Rally Notebook — core model (zero dependencies).

export interface Rally { shots: number; length: number; boast: number; winner?: boolean; error?: boolean; seconds?: number }
export interface Metric { k: string; v: number; suffix: string }
export interface Result { metrics: Metric[]; details: { k: string; v: string }[]; verdict: string }
const r2 = (x: number): number => Math.round(x * 100) / 100;
export const DEMO = {"rallies": [{"shots": 18, "length": 11, "boast": 2, "winner": true, "error": false, "seconds": 42}, {"shots": 24, "length": 16, "boast": 3, "winner": false, "error": true, "seconds": 55}, {"shots": 12, "length": 6, "boast": 2, "winner": true, "error": false, "seconds": 28}, {"shots": 30, "length": 21, "boast": 4, "winner": false, "error": false, "seconds": 71}, {"shots": 9, "length": 4, "boast": 1, "winner": false, "error": true, "seconds": 20}, {"shots": 21, "length": 14, "boast": 3, "winner": true, "error": false, "seconds": 49}, {"shots": 16, "length": 10, "boast": 2, "winner": false, "error": false, "seconds": 37}, {"shots": 27, "length": 18, "boast": 3, "winner": true, "error": false, "seconds": 63}]};
export function analyze(input: { rallies: Rally[] }): Result {
  const rs = input?.rallies;
  if (!Array.isArray(rs) || rs.length === 0) throw new Error("rallies must be a non-empty array");
  let shots = 0, length = 0, boast = 0, winners = 0, errors = 0, seconds = 0;
  for (const r of rs) {
    if (!(r.shots > 0) || r.length < 0 || r.boast < 0 || r.length + r.boast > r.shots)
      throw new Error("each rally needs shots>0 and length+boast<=shots");
    shots += r.shots; length += r.length; boast += r.boast;
    if (r.winner) winners++; if (r.error) errors++; seconds += r.seconds ?? 0;
  }
  const lengthPct = r2(length / shots * 100), boastPct = r2(boast / shots * 100);
  const errorPct = r2(errors / rs.length * 100), winnerPct = r2(winners / rs.length * 100);
  const score = r2(Math.max(0, Math.min(100, lengthPct * 0.9 + winnerPct * 0.7 - errorPct * 0.8 + boastPct * 0.4)));
  const verdict = errorPct >= 30 ? "cut_errors" : boastPct < 8 ? "boast_more" : lengthPct >= 55 ? "length_first" : "balanced";
  return { verdict,
    metrics: [
      { k: "m1", v: rs.length, suffix: "" }, { k: "m2", v: r2(shots / rs.length), suffix: "" },
      { k: "m3", v: lengthPct, suffix: "%" }, { k: "m4", v: boastPct, suffix: "%" },
      { k: "m5", v: errorPct, suffix: "%" }, { k: "m6", v: winnerPct, suffix: "%" }],
    details: [ { k: "d1", v: String(shots) }, { k: "d2", v: String(r2(seconds / rs.length)) },
      { k: "d3", v: String(score) } ] };
}
