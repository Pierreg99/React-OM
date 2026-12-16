# OM UI Masterclass / DE & EN
DE: Komponenten sind Funktionen, die mit h() einen unveränderlichen Knoten erzeugen. signal() speichert Zustand. createRoot() erhält die expliziten Signalquellen und fasst Aktualisierungen pro Microtask zusammen. Aktuell wird der DOM vollständig ersetzt. Das Native-Protokoll liefert nur eine serialisierbare Beschreibung.

EN: Components return nodes via h(). signal() stores state. createRoot() subscribes to explicitly supplied signals and batches updates per microtask. DOM replacement is currently complete. The native protocol serializes a description, not a native view.

Exercise / Übung: extend the counter demo with reset; add a regression test. Next: keyed reconciliation and real native host.

## Wave 02 — Keyed reconciliation / Schlüsselbasierter Abgleich
DE: Geschwister mit stabilen keys behalten bei Umsortierung ihre DOM-Identität. Ohne key gilt die Position. Ereignislistener werden bei geänderten Funktionen ausgetauscht. jsx(type, props, key) ist das Ziel eines späteren Compilers; derzeit kein eigener Parser. Übung: sortiere eine Liste mit stabilen IDs und prüfe DOM-Identität, anschließend echte Browser-Fokusprüfung.

EN: Stable sibling keys retain DOM identity across reorder; unkeyed children match by position. Changed listeners are replaced. The JSX runtime is a future compiler target, not a parser. Exercise: reorder a list with stable IDs, assert identity, then test actual browser focus.
