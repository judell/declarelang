// An edge's curve fits the room between its two ends (apps/explainers/toolkit/flow.declare, FlowEdge).
// Two edges into one side of a node, from a near node and from one far to the side and a little
// lower, don't cross; a curve whose other end is ahead stays between its ends; one whose other end
// is behind still goes out and loops round.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { tempDir } from "./harness.mjs";

const dir = tempDir("flow-edge-curves-");
const file = join(dir, "app.declare");
const check = join(dir, "check.mjs");
const toolkit = relative(dir, fileURLToPath(new URL("../apps/explainers/toolkit/flow.declare", import.meta.url))).split(sep).join("/");
writeFileSync(file, `include [ "${toolkit}" ]

App [ width = 1400, height = 700, theme = SanFrancisco,
    canvas: FlowCanvas [ width = 100%, height = 100%,
        hub: FlowNode [ x = 600, y = 400, width = 200, height = 60 ],
        near: FlowNode [ x = 821, y = 239, width = 200, height = 60 ],
        far: FlowNode [ x = 1207, y = 247, width = 200, height = 60 ],
        nearLeft: FlowNode [ x = 379, y = 239, width = 200, height = 60 ],
        farLeft: FlowNode [ x = -7, y = 247, width = 200, height = 60 ],
        level: FlowNode [ x = 1000, y = 400, width = 200, height = 60 ],
        eNear: FlowEdge [ from = { app.canvas.near }, to = { app.canvas.hub }, fromPort = "bottom", toPort = "top" ],
        eFar: FlowEdge [ from = { app.canvas.far }, to = { app.canvas.hub }, fromPort = "bottom", toPort = "top" ],
        eNearLeft: FlowEdge [ from = { app.canvas.nearLeft }, to = { app.canvas.hub }, fromPort = "bottom", toPort = "top" ],
        eFarLeft: FlowEdge [ from = { app.canvas.farLeft }, to = { app.canvas.hub }, fromPort = "bottom", toPort = "top" ],
        eBehind: FlowEdge [ from = { app.canvas.level }, to = { app.canvas.hub }, fromPort = "bottom", toPort = "top" ]
        ]
    ]
`);
writeFileSync(check, `export default async ({ expect, page }) => {
  // each edge's curve as points on the canvas, from its far end to the hub
  const curves = await page.evaluate(() => {
    const c = window.__declare.find("app").canvas;
    return Object.fromEntries(["eNear", "eFar", "eNearLeft", "eFarLeft", "eBehind"].map((name) => {
      const k = c[name];
      return [name, Array.from({ length: 81 }, (_, i) => { const p = k.at(i / 80); return { x: p.x + k.x, y: p.y + k.y }; })];
    }));
  });
  const side = (p, q, r) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
  // two curves that end at the same point, crossing anywhere before they reach it
  const cross = (A, B) => {
    const end = A.at(-1), clear = (p) => Math.hypot(p.x - end.x, p.y - end.y) > 6;
    return A.slice(1).some((q, i) => B.slice(1).some((s, j) => {
      const p = A[i], r = B[j];
      return clear(p) && clear(q) && side(p, q, r) * side(p, q, s) < 0 && side(r, s, p) * side(r, s, q) < 0;
    }));
  };
  const between = (P) => {
    const y0 = Math.min(P[0].y, P.at(-1).y), y1 = Math.max(P[0].y, P.at(-1).y);
    return P.every((p) => p.y > y0 - 0.5 && p.y < y1 + 0.5);
  };
  expect(curves.eNear.at(-1)).toEqual({ x: 700, y: 400 });
  expect(curves.eFar.at(-1)).toEqual({ x: 700, y: 400 });
  expect(cross(curves.eNear, curves.eFar)).toBe(false);
  expect(cross(curves.eNearLeft, curves.eFarLeft)).toBe(false);
  for (const name of ["eNear", "eFar", "eNearLeft", "eFarLeft"]) expect(between(curves[name])).toBe(true);
  // its other end is behind both sides: it goes out past each and loops round
  expect(between(curves.eBehind)).toBe(false);
};`);
const result = spawnSync(process.execPath, ["tools/verify.mjs", file, "--assert", check], {
  cwd: new URL("../", import.meta.url), encoding: "utf8",
});
assert.equal(result.status, 0, result.stdout + result.stderr);
