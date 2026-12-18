import { test } from "node:test";
import assert from "node:assert/strict";

import { analyze, DEMO } from "../src/core.ts";
test("demo metrics are the documented fictional values", () => {
  const r = analyze(DEMO as never);
  assert.equal(r.metrics[0].v, 8); assert.equal(r.metrics[1].v, 19.63);
  assert.equal(r.metrics[2].v, 63.69); assert.equal(r.metrics[4].v, 25);
  assert.equal(r.verdict, "length_first"); assert.equal(r.details[0].v, "157");
});
test("error-heavy log flips the verdict", () => {
  const bad = { rallies: (DEMO as never as {rallies: object[]}).rallies.map((x) => ({...x, error: true, winner: false})) };
  assert.equal(analyze(bad as never).verdict, "cut_errors");
});
test("invalid rally shapes are rejected", () => {
  assert.throws(() => analyze({ rallies: [] } as never));
  assert.throws(() => analyze({ rallies: [{ shots: 3, length: 3, boast: 2 }] } as never));
});

import { graficoSvg } from "../src/grafico.ts";
test("grafico is deterministic SVG with the accent colour", () => {
  const r = analyze(DEMO as never);
  assert.equal(graficoSvg(r), graficoSvg(r));
  assert.ok(graficoSvg(r).includes("#38bdf8"));
});
