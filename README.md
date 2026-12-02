# HomeBrew. Kaffeefinder

Responsive, deutschsprachige Einseiten-Demo mit vier Quizfragen und fünf
simulierten Kaffee-Empfehlungen. Reines HTML, CSS und JavaScript; kein Backend,
keine Installation und kein Build erforderlich.

## Präsentieren

`index.html` direkt im Browser öffnen. Eine Internetverbindung ist nur für die
Google Fonts (Poppins und Inter) nötig; ohne Verbindung greifen lokale
Sans-Serif-Schriften. Die Kaffee-Illustration ist direkt eingebettet.

Das HomeBrew-Logo ist als `logo.jpeg` neben `index.html` eingebunden und kann
dort ausgetauscht werden. Ohne Bild bleibt die HomeBrew.-Wortmarke mit dem
Bohnen-Symbol sichtbar.

## Aufbau

- `index.html`: Startansicht, Quiz und Ergebnisansicht.
- `styles.css`: Markenfarben, responsive Layouts und reduzierte Animationen
  bei entsprechender Systemeinstellung.
- `script.js`: Fragen, fünf Demo-Röstungen, gewichtetes Matching und
  zubereitungsabhängige Tipps für Einsteiger und Erfahrene.

Das Matching gewichtet Geschmack, Zubereitung, Trinkstil und Erfahrung.
Die Prozentanzeige ist ein simulierter Demo-Wert, keine wissenschaftliche
Bewertung. Alle Antworten bleiben ausschließlich im Arbeitsspeicher der Seite.
Neustart oder Neuladen setzt sie zurück. Es werden keine Bestellungen,
Zahlungen oder Shop-Aufrufe ausgelöst.
