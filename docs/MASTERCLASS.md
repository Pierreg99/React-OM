# OM UI Masterclass / DE & EN
DE: Komponenten sind Funktionen, die mit h() einen unveränderlichen Knoten erzeugen. signal() speichert Zustand. createRoot() erhält die expliziten Signalquellen und fasst Aktualisierungen pro Microtask zusammen. Aktuell wird der DOM vollständig ersetzt. Das Native-Protokoll liefert nur eine serialisierbare Beschreibung.

EN: Components return nodes via h(). signal() stores state. createRoot() subscribes to explicitly supplied signals and batches updates per microtask. DOM replacement is currently complete. The native protocol serializes a description, not a native view.

Exercise / Übung: extend the counter demo with reset; add a regression test. Next: keyed reconciliation and real native host.
