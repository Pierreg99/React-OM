<div align="center">
<img src="assets/omega.svg" width="100" alt="OMEGA mark"/>
<h1>REACT OMEGA • OM UI</h1>
<p>Independent declarative UI runtime for web and native platforms</p>
<p><a href="docs/ARCHITECTURE.md">Architecture</a> · <a href="docs/ROADMAP.md">Roadmap</a> · <a href="docs/MASTERCLASS.md">Masterclass DE/EN</a> · <a href="examples/web/index.html">Demo</a></p>
</div>

## Wave 02 — experimental
Original JavaScript core, explicit signals, component trees, DOM renderer and versioned native plan. No React or React Native runtime dependencies. Not a fork or affiliated product. Native plan is **not** a native renderer; DOM updates now use keyed incremental reconciliation. Preliminary JSX runtime and TypeScript declarations; no JSX compiler, React compatibility, SSR or native binaries yet. Real browser focus behavior remains unverified.

```sh
node --test tests/runtime.test.mjs
python3 -m http.server 8000
# open http://localhost:8000/examples/web/
```

## Developer cockpit
<a href="docs/EVIDENCE.md"><img src="assets/runtime.svg" width="32" alt="Runtime"/> Evidence &amp; gates</a> · <a href="docs/ROADMAP.md">100-phase ledger</a>

```sh
npm test
node bin/om-ui.mjs --version
```
