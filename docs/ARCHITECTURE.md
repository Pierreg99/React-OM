# Architecture / Architektur
Decision ADR-001: original JS component API and explicit signal subscriptions first; optional Rust/WASM scheduler later. Compared with a Rust-first runtime (higher native integration cost now) and React fork (violates independent implementation goal). No performance superiority claimed. Measure render latency, memory, focus retention, and native startup against pinned baselines before claims.

Core -> resolved tree -> DOM host or native protocol -> future Kotlin/Swift hosts. No arbitrary markup injection. Native protocol v1 is data only; event identifiers are not yet dispatched. Explicitly limited DOM property allowlist; full replacement means focus and selection can be lost. Production readiness, native builds, screen reader behavior, keyed reconciliation and compatibility unverified.

## ADR-002: incremental host reconciliation
Root retains records; same tag/key retains identity, keyed siblings matched by Map, unkeyed siblings by position. Text, props and listeners patch incrementally. Unsupported tags/props and duplicate keys rejected before patch. Reordering uses insertBefore; no minimal-move or focus guarantees. Controlled inputs update when virtual value changes, allowing local editing when unchanged. JSX runtime maps automatic transform calls; no JSX parser. Type declarations are preliminary. Native protocol remains unchanged.
