// Überführt Datensätze aus älteren App-Versionen (LocalStorage oder CSV-Import)
// in das aktuelle Feldschema. Mehrfaches Anwenden ändert nichts mehr.

const ZUSTAND = 'Allgemeiner Zustand';
const SCHAEDEN = 'Erfassung weiterer Schäden und Krankheiten';
const ERGAENZUNGEN_SCHAEDEN = 'Ergänzungen (Schäden)';
const ERGAENZUNGEN_SCHAEDEN_ALT = 'Ergänzungen/Problembeschreibungen (S.9)';
const BESCHREIBUNG_ALT = 'Beschreibung der Schäden und Krankheiten';

export function migrateTree(tree) {
    const migrated = { ...tree };
    const notes = [];

    // "Nachpflanzung" (ja/nein) → "Allgemeiner Zustand"
    if ('Nachpflanzung' in migrated) {
        const value = String(migrated['Nachpflanzung'] || '').trim().toLowerCase();
        if (value === 'ja' && !migrated[ZUSTAND]) {
            migrated[ZUSTAND] = 'Nachpflanzung';
        }
        delete migrated['Nachpflanzung'];
    }

    // Die frühere Freitext-Beschreibung ist jetzt eine Auswahlliste (Verortung),
    // der alte Text bleibt in den Ergänzungen erhalten.
    if (BESCHREIBUNG_ALT in migrated) {
        notes.push(migrated[BESCHREIBUNG_ALT]);
        delete migrated[BESCHREIBUNG_ALT];
    }

    // Umbenannte Schadensarten
    if (migrated[SCHAEDEN]) {
        migrated[SCHAEDEN] = migrated[SCHAEDEN].split(',').map(value => {
            if (value === 'Frostrisse/Sonnenbrand') return 'Frostschäden/Sonnenbrand';
            if (value === 'weitere') return 'andere';
            if (value === 'abgebrochene Spitze') {
                notes.push('abgebrochene Spitze');
                return 'abgebrochen';
            }
            return value;
        }).join(',');
    }

    const newNotes = notes.filter(note => note && note.trim());
    if (newNotes.length > 0) {
        const existing = migrated[ERGAENZUNGEN_SCHAEDEN] || migrated[ERGAENZUNGEN_SCHAEDEN_ALT];
        migrated[ERGAENZUNGEN_SCHAEDEN] = [existing, ...newNotes].filter(Boolean).join('; ');
    }

    return migrated;
}
