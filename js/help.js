// Help System
export function showHelp(topic) {
    const modal = document.getElementById('helpModal');
    const content = document.getElementById('helpContent');
    
    const helpTexts = {
        'baumId': `
            <h3>Baum-ID vergeben</h3>
            <p>Die Baum-ID ist super wichtig und ist so aufgebaut: <strong>Lokalgruppe-Baumreihe-Baum</strong></p>
            <p><strong>Beispiele:</strong></p>
            <ul>
                <li>LRO-B-09 (Lokalgruppe LRO, Reihe B, Baum 9)</li>
                <li>DA-C-02 (Lokalgruppe DA, Reihe C, Baum 2)</li>
            </ul>
            <p><strong>Bei mehrstämmigen Bäumen:</strong></p>
            <p>Füllt mehrere Formulare aus und benennt:</p>
            <ul>
                <li>Den dicksten Stämmling: LRO-B-09.1</li>
                <li>Den zweitdicksten: LRO-B-09.2</li>
                <li>usw.</li>
            </ul>
        `,
        
        'allgemeinerZustand': `
            <h3>Allgemeiner Zustand</h3>
            <p>Diese Angabe ist vor allem für die Auswertung aller folgenden Daten wichtig. Es werden damit Ausfälle gezählt, aber auch Fälle, die z.B. nicht in Zuwachsdarstellungen vorkommen können, obwohl der Baum nicht im eigentlichen Sinne ausgefallen ist.</p>
            <p>Wenn keine der Optionen zutrifft, der Baum also „normal“ ist, kann das Feld frei bleiben.</p>
        `,
        
        'wuchshoehe': `
            <h3>Wuchshöhe messen</h3>
            <p><strong>Ist der Baum 4 m oder kleiner?</strong></p>
            <p>Messung mit dem Zollstock. Um bis 4 m zu messen, einfach den Zollstock am Stamm ansetzen und in zwei Teilen die Höhe ermitteln.</p>
            
            <p><strong>Ist der Baum größer (bis ca. 6 m)?</strong></p>
            <p>Befestigt einen Becher an einem Teleskopstab/Dachlatte/gerader Stange und stülpt ihn daran über die Baumspitze. Die Wuchshöhe ergibt sich aus der Länge der Stange plus der Höhe bis zu deren Ansatz, wenn sie mit dem Becher an der Baumspitze hängt.</p>
            
            <p><strong>Zu hoch für die direkte Messung?</strong></p>
            <p>Nutzung des "Försterdreiecks" (siehe Anleitung unten)</p>
            
            <h3>Anleitung Försterdreieck:</h3>
            <ol>
                <li>Geraden Stock in die Hand nehmen und Arm waagerecht ausstrecken.</li>
                <li>Stock Richtung Gesicht kippen, bis er waagerecht ist und vorsichtig in der Hand verschieben, bis seine Spitze an der Schläfe auf Augenhöhe anliegt. Dabei das Handgelenk nicht abknicken!</li>
            </ol>
            <img src="images/foerstner_kalibration.jpg" alt="Kalibrierung">
            <ol start="3">
                <li>Den Stock senkrecht Richtung Baum halten und die Griffstelle markieren für kommende Messungen.</li>
            </ol>
            <img src="images/foerstner_seite.jpg" alt="Seitenansicht">
            <ol start="4">
                <li>Mit ausgestrecktem Arm und senkrechtem Stock so lange rückwärtsgehen (möglichst nicht hangaufwärts oder -abwärts!), bis der Stock so lang wie der Baum erscheint (dabei ggf. ein Auge schließen).</li>
            </ol>
            <img src="images/foerstner_ego.jpg" alt="Ego-Perspektive">
            <ol start="5">
                <li>Von dort den Abstand zwischen dem eigenen Auge (oder auf dem Boden der Fußknöchel) und dem Baum mit dem langen Maßband messen. Diese Distanz entspricht der Baumhöhe.</li>
            </ol>
        `,
        
        'trieblaenge': `
            <h3>Trieblänge messen</h3>
            <p>Das Wachstum im vergangenen Jahr gibt Hinweise über die Vitalität des Baums. Schätzt dafür die durchschnittliche Länge der einjährigen Triebe im <strong>oberen äußeren</strong> Kronenbereich.</p>
            <p>Messt zu Beginn bei mindestens einem Baum genau. Bildet dazu einen Durchschnitt aus 3 bis 10 der längsten Triebe (je nachdem, wie unterschiedlich lang sie sind). Danach könnt ihr die anderen Bäume als mehr, gleich oder weniger vital schätzen und eine entsprechende Zahl eintragen. Wichtig: Kontrolliert gelegentlich eure Schätzungen mit erneuten Messungen.</p>
            <ul>
                <li><em>Sonderfall 1:</em> Falls der Baum noch sehr klein ist und keine Krone gebildet hat, messt nur den Zuwachs des einen Haupttriebs (Stamm) und nicht mehrerer Triebe.</li>
                <li><em>Sonderfall 2:</em> Falls die Bäume zu hoch sind, um die Triebe zu messen, versucht dennoch euch an einem kleineren Baum zu eichen und die Trieblänge der hohen Bäume von weiter weg grob abzuschätzen.</li>
                <li><em>Sonderfall 3:</em> Falls die Trieblänge wegen einem der unter „Allgemeiner Zustand“ genannten Gründe nicht messbar ist, tragt eine -1 ein. Falls der Baum lebt, aber keine Triebe gebildet hat, tragt eine 0 ein.</li>
            </ul>
            <p><em>Hinweis:</em> Einjährige Triebe beginnen an ihrem Ansatz, der „Triebbasisnarbe“. Dort sitzen viele Knospen gedrungen zusammen:</p>
            <img src="images/trieb.jpg" alt="Trieb-Erklärung">
        `,
        
        'neigung': `
            <h3>Neigung des Baums</h3>
            <p>Wie gerade steht der Baum? (gedachte Linie vom Stammfuß bis zur Baumspitze)</p>
            <img src="images/neigung.png" alt="Neigungswinkel">
            <p><strong>Kategorien:</strong></p>
            <ul>
                <li><strong>Sehr gerade:</strong> < 10° Neigung</li>
                <li><strong>Leicht geneigt:</strong> > 10° Neigung</li>
                <li><strong>Sehr geneigt:</strong> > 30° Neigung</li>
            </ul>
        `,
        
        'baumscheibe': `
            <h3>Was ist eine Baumscheibe?</h3>
            <p>Darunter verstehen wir hier den <strong>Bereich von 1 m Durchmesser</strong> um den Baum, in dem sich die Konkurrenz zu anderen Pflanzen besonders nachteilig für junge Bäume auswirken kann.</p>
            <p><strong>Wichtig:</strong> Betrachtet nur diesen Bereich, unabhängig davon, wie die Fläche drumherum aussieht.</p>
        `
    };
    
    content.innerHTML = helpTexts[topic] || '<p>Keine Hilfe verfügbar.</p>';
    modal.classList.add('active');
}

export function closeHelp() {
    document.getElementById('helpModal').classList.remove('active');
}

// Expose to window for onclick handlers
window.showHelp = showHelp;
window.closeHelp = closeHelp;
