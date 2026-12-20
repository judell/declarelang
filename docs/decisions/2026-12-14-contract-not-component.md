# Declare's component story is the contract at the seam that ships, not a component layer inside the language

Status: decided 2026-12-14 · revisit when Declare lands `import` or compiled libraries, or David's announced breaking release changes composition

**Question:** Whether to press Declare for a Visual Basic / XMLUI style component layer (black-box units with a property sheet, events and lifecycle), and whether a language-neutral component layer still has room now that agents build most UI.

**Decision:** Don't ask Declare for black-box components inside the language. Declare's composition is `class` plus `include`, one compiled graph the kernel sees whole; a boundary cut through it would turn constraints into events and glue at the seam, the very "things to forget" that components are credited with abolishing. The governance value components carry (know what a system is made of, validate how its parts are configured, observe it through a shared vocabulary) is delivered at the unit that ships: the island/host seam and the packaged program, where the compiler already emits a bill of materials. The room for a language-neutral layer is a **description-and-trace contract**: declared configuration with types and defaults, required capabilities, emitted events, and a trace vocabulary, that an XMLUI component's metadata and a Declare island or package can both be expressed in. Neutral at the description and observability level, not the binary level.

<details>
<summary><b>Evidence</b></summary>

- The compiled `Crumb` class in cognitive-tours' `app.5091d629.js`: a record of typed decls with extracted `deps`, three body slots, and kernel bytecode; `buildProduction` (`tools/declarec.mjs`) emits `usedClasses`, `capabilities.needed` / `absent` and the `ship` block beside it. The contract exists; it is per program, not per part.
- `docs/system-design/composition.md`: "Compiled libraries are deliberately out of scope (source-merge only)", ruled 2026-07-03.
- `docs/system-design/capabilities.md` §7: "live editing is shape 3 — a component", keyed by `data-declare-slot`, the host managing the interior and the App carrying zero knowledge of it.
- `browser/declare-boot.d.ts`: the embedding API (`boot` with `provides`, `host`, `onNavigate`, `onPost`; `observe`). cognitive-tours' `accessibility.js` is a plain-HTML second view of the same live map across that seam.
- Jon Udell, "How components can help us govern coding agents", InfoWorld, 2026-11-09: "it's the contract between component and container that matters, not the framework."
- David Temkin's characterization of Declare's sharing, relayed by Jon: "it's just class-based code sharing."
</details>

<details>
<summary><b>Alternatives</b></summary>

- **VB-style components inside Declare.** Rejected: cuts the kernel's constraint graph and reintroduces lifecycle glue across the cut.
- **Web Components as the neutral layer.** Rejected for the same reason it stalled against React: the framework owns reactivity, and a DOM-level boundary interrupts it.
- **Binary-level neutrality (COM/OCX).** Worked once, with one platform and a market of component vendors; neither holds here.
- **Leave it as a class library.** Fine for construction (the toolkit works as one), but yields no cross-language governance.
</details>

**Revisit when:** Declare gains `import` or a package manifest; David's next release changes composition; or a first experiment is run: describe the cognitive-tours compiled viewer in a manifest that XMLUI's component docs could also emit.
