# Wave 01 evidence
Ten synchronous contract checks were executed successfully in a JavaScript isolate before commit. This is not a Node runtime or browser test. The additional microtask/root regression is supplied for Node CI and not yet executed at authoring time. Real browser, native Android/iOS, package release, CI outcome: NOT_RUN at authoring. No React compatibility claim. Review the exact PR head CI before acceptance.

## Wave 01 verification (readback)
Commit bcf26e155b76d17bc7e694093536294db9c35141, Actions run 49445371488, job 152205032644: actual logs report TAP 2 tests passed, zero failed. One group contains ten assertions, the second tests batching and cleanup. PR #1 readback shows open, non-draft, unmerged; its state is preserved. Wave 02 uses a stacked draft branch.

## Wave 02 gates
Node fixture tests cover incremental reconciliation; real browser, native runtime and TypeScript compiler remain NOT_RUN at authoring. No claim of production performance or native execution. New CI must be checked at exact head. DOM is exclusively owned by root; external mutations unsupported. Validate full tree before patch; not a transaction for host failures. Keyed reorder identity is tested on fixture, focus/selection in actual browser remains pending. JSX runtime is a transform target, not a compiler. CLI currently supports help/version only. CryoPG integration awaits pinned contracts and compatibility tests.
