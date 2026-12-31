# Changelog

## v0.2.2

### Neuer Name
- Die Karten heißen jetzt **Custom Hue Card** (`custom:custom-hue-card`) und **Custom Hue Slider Card** (`custom:custom-hue-slider-card`), wie das Repository. Die Datei heißt `custom-hue-card.js`, die Theme-Variablen `custom-hue-card-accent` und `custom-hue-card-tile`.
- Dashboards mit den alten Namen `custom:hue-room-card` und `custom:hue-room-slider-card` und Themes mit den alten Variablen funktionieren weiter. HACS stellt die Ressource beim Update selbst um; wer die Karte von Hand installiert hat oder Ressourcen in YAML pflegt, ändert den Dateinamen dort.
- README und Demo stellen klar, dass dies ein unabhängiges Projekt ist, ohne Verbindung zu Signify oder Philips. Beschreibungen und Bilder werben nicht mehr mit der Hue-App.

## v0.2.1

Enthält alles aus den Vorab-Versionen von v0.2.1.

### Neu
- **Effekte der Lampen** (`show_effects`, Standard an): Lampen, die Effekte melden, zeigen sie aufgeklappt unter Weißtönen und Farben, zum Beispiel Kerze, Funkeln oder Sonnenuntergang, mit Namen aus Home Assistant und passenden Icons. Ein laufender Effekt steht auch auf der zugeklappten Kachel („55 % · Kerze“). „Aus“ beendet nur einen laufenden Effekt und schaltet keine Lampe ein. Mehr als 13 Effekte (z. B. WLED) erscheinen als Auswahlliste. Dimmbare Lampen ohne Farbe lassen sich dafür jetzt auch aufklappen. Gilt auch im Popup.
- **Raumkarte als Popup** (`popup`): Ein Tipp auf Name oder Icon der Raum-Slider-Karte öffnet die ganze Raumkarte in einem Dialog, mit Szenen, Lichtern, Schaltern und Sensoren. Raum, Entitäten, Namen, Reihenfolge und Größe kommen von der Slider-Karte, alles unter `popup` geht als Option an die Raumkarte (`popup: true` oder z. B. `popup: { show_sensors: false }`). Im Editor unter „Raumkarte als Popup“ mit den Bereichen und der Spaltenzahl. Schließen mit ✕, Tipp daneben oder Escape; auf dem Handy kommt es von unten. Die Leiste behält Wischen, Tippen und Gedrückthalten. Ohne `popup` bleibt alles wie bisher.
- **Eigenes Icon** (`icon`) für die Raumkarte und die Raum-Slider-Karte, im Editor mit der Icon-Auswahl von Home Assistant direkt unter dem Titel. Praktisch für Karten ohne Raum, deren Lampen von Hand eingebunden sind. Leer bleibt das Icon des Raums.

### Behoben
- Ein Name konnte mitten im Wort umbrechen („Readin-g lamp“), wenn sein längstes Wort weniger als 8 Buchstaben hat und die Kachel schmal ist, zum Beispiel bei drei Spalten. Jetzt wird jedes zu breite Wort etwas kleiner, bis höchstens 80 %.
- Der Fokusrahmen um das ✕ im Popup war bei Bedienung mit der Tastatur oben und rechts abgeschnitten.
- Im Karteneditor sprang die Seite beim Ändern einer Einstellung nach oben, vor allem in der Raum-Slider-Karte und in der iOS-App. Der Editor wurde bei jeder Änderung komplett neu aufgebaut, samt den Formularen von Home Assistant (Icon, Entität, Aktionen, Entitätsauswahl), die dabei kurz keine Höhe hatten. Jetzt ändert er wie die Karte nur, was sich ändert, und die Formulare bleiben bestehen.

## v0.2.0

Enthält alles aus den Vorab-Versionen von v0.2.0 und die Rückmeldungen aus den Tests darin.

### Neu
- **Raum-Slider-Karte** (`custom:hue-room-slider-card`): eine zweite, kompakte Karte im selben Paket, nur mit dem Raum, in den Farben der eingeschalteten Lampen. Oben ein großes Icon, der Raumname groß und fett, „4 von 6 Lichtern an · 61 %“ und der Raumschalter, darunter der Helligkeits-Slider über die ganze Breite. Etwa 88 px hoch, so groß wie die Hue-like-Karte; Name, Status und Icon sind auch bei `scale: 80` noch etwa so groß wie dort (17,6 / 11,6 / 27 px).
  - Wischen setzt die Helligkeit, relativ oder absolut wie in der Raumkarte.
  - Tippen und Gedrückthalten auf dem Slider führen die Standard-Aktionen von Home Assistant aus (`tap_action`, `hold_action`), zum Beispiel `navigate` zu einem anderen Dashboard; ein Tipp auf den Namen führt die Aktion beim Tippen ebenfalls aus. Im Editor mit dem Aktions-Editor von Home Assistant. Ohne Aktion beim Tippen setzt ein Tipp auf den Slider wie gewohnt die Helligkeit.
  - Aktionen, die eine Entität brauchen (`more-info`, `toggle`), nutzen `entity`. Ohne Angabe nimmt die Karte die Lichtgruppe des Raums (bei Hue der Raum), sonst seine erste Lampe; so erscheint nie die Meldung, dass keine Entität angegeben ist. Im Editor als Feld über den Aktionen.
  - Mit der Tastatur: Pfeiltasten für die Helligkeit, Eingabetaste für die Aktion beim Tippen.
  - Auch in der Kartenauswahl und als Vorschlag beim Auswählen einer Lampe mit Raum.
- **Eigene Reihenfolge** (`order`): Lampen, Szenen, Schalter und Sensoren lassen sich selbst sortieren. Im Editor unter „Reihenfolge“ mit Pfeilen nach oben und unten, je Bereich mit „Automatisch sortieren“ zum Zurücksetzen. Platzierte Entitäten kommen zuerst, alles andere folgt in der automatischen Reihenfolge am Ende seines Bereichs, so erscheinen neue Geräte im Raum weiterhin von selbst. Die Pfeile funktionieren mit Tastatur und Screenreader, der Fokus bleibt beim Verschieben auf der Entität.
- **Sensoren öffnen den Dialog von Home Assistant:** Ein Tipp auf einen Sensor zeigt seinen Verlauf im Standard-Dialog („Mehr Infos“). Die Sensor-Kacheln sind dafür echte Buttons, mit Tastatur und Screenreader bedienbar. Lampen, Szenen und Schalter bleiben ohne Dialog.
- **Szenenfarben im Editor:** Der Stift neben einer Szene öffnet unter dem Namen ihre Farben. Jede Farbe lässt sich mit einem Farbwähler ändern, es gibt bis zu vier Farben, mindestens eine; „Automatische Farben“ holt die aus dem Namen erratenen zurück.
- **Relative Raumhelligkeit** (`room_brightness`, Standard `relative`): Der Raum-Slider verschiebt alle eingeschalteten dimmbaren Lampen um denselben Betrag, die Abstände zwischen ihnen bleiben wie in der Hue-App erhalten. Aus 50 % und 80 % werden 60 % und 90 %, wenn der Raum von 65 % auf 75 % gezogen wird. Die Lampen-Kacheln ziehen beim Schieben live mit. Keine Lampe geht über 100 % oder unter 1 %, Dimmen schaltet also keine Lampe aus; innerhalb einer Bewegung rechnet die Karte vom Startwert, so kommen die Abstände zurück, wenn man wieder zurückzieht. Mit `room_brightness: absolute` (im Editor unter „Darstellung“) bekommen wie bisher alle Lampen denselben Wert.

### Behoben
- Sensoren konnten ohne Wert erscheinen, wenn die Karte gezeichnet wurde, bevor Home Assistant seine Übersetzungen geladen hatte: Die Karte hat danach nicht neu gezeichnet, weil sich an den Zuständen nichts geändert hatte. Jetzt reagiert sie auch, wenn Home Assistant seine Formatierung oder seine Verzeichnisse (Räume, Geräte, Entitäten) austauscht, zum Beispiel nach einer Umbenennung.

### Geändert
- **Ruhigere Raumfarbe mit Tiefe** in der Kopfzeile und der Raum-Slider-Karte, angelehnt an die Hue-like-Karte: die Farben der eingeschalteten Lampen als waagerechter Verlauf mit festen Rändern (bei einer Farbe eine einfarbige Fläche) statt schräg gemischt mit Lichtschimmer. Die untere Hälfte wird umso dunkler, je weniger hell der Raum ist. Name und Status bleiben in der Lampenfarbe und gut lesbar: an gerenderten Pixeln gemessen mindestens 9 : 1 bei warmem bis kaltem Weiß und jeder Helligkeit. (Ein Schatten über die ganze Karte wie bei der Hue-like-Karte ließ dort weder dunkle noch weiße Schrift lesbar.)
- Der Raum-Slider zeigt den Durchschnitt der eingeschalteten **dimmbaren** Lampen. Ein/Aus-Lampen zählten vorher mit 100 % mit und verfälschten den Wert.
- Während Pfeiltasten einen Slider verstellen, warten Aktualisierungen aus Home Assistant wie beim Ziehen, damit die Vorschau nicht zurückspringt.

## v0.1.0

Erste stabile Version. Enthält alles aus den Vorab-Versionen beta 2 bis beta 6 und die Rückmeldungen aus den Tests darin.

### Neu
- **Eigene Anzeigenamen** für jede Entität (`names`). Im Editor über den Stift neben der Entität, auch für zusätzlich eingebundene Entitäten. Ein leerer Name holt den Namen aus Home Assistant zurück. Hilft bei Namen wie „Tasmota-Fussbodenheizung Fussbodenheizung“ oder „Meter Plus 691D Luftfeuchtigkeit“.
- **Größe der Karte einstellbar** (`scale`, 60–140 %): Kacheln, Abstände, Slider und Schrift werden gemeinsam kleiner oder größer. Im Editor unter „Darstellung“.
- **Schriftgröße einstellbar** (`font_scale`, 70–160 %), zusätzlich zur Größe.
- **Schaltleiste für Ein/Aus-Lampen:** Lampen, die nur ein- und ausschalten können, haben dort, wo dimmbare Lampen den Slider haben, eine Leiste „Einschalten“/„Ausschalten“. Alle Lampen-Kacheln haben so dieselbe Form, und neben einer dimmbaren Lampe bleibt keine leere Fläche. Der runde Knopf entfällt bei diesen Lampen, die Leiste ist ihr Schalter.
- **Live-Demo** auf [GitHub Pages](https://pfillip.github.io/custom-hue-card/): Die Karte läuft im offiziellen Live-Demo-Embed von Home Assistant, mit echtem Dashboard-Look, Theme- und Sprachumschaltung und automatischer Raum-Erkennung.

### Geändert
- **Standardgröße 85 %** statt 100 %: Die Karte passt so besser neben die Karten von Home Assistant. Wer die bisherige Größe möchte, setzt `scale: 100`.
- **Kräftigere Lichtfarben:** Lampen ohne Farbangabe (Ein/Aus, dimmbar) leuchten in warmem Gold statt in blassem Creme, Farben und Weißtöne werden weniger mit Weiß gemischt. Eingeschaltete Kacheln und die Kopfzeile haben einen leichten Verlauf, oben links heller, unten rechts dunkler.
- Die Textfarbe auf eingeschalteten Kacheln richtet sich nach dem tatsächlich besseren Kontrast. Alle Farben, die die Karte anzeigen kann, erreichen mindestens 4,8 : 1.
- Der Hinweis „Nur Ein/Aus“ unter Lampen, die nur schalten können, ist weg (siehe Schaltleiste).
- **README, Live-Demo und Bilder auf Englisch**, im Aufbau der Very Custom Energy House Card: Buttons für Marketplace und HACS, Bilder mit festen Adressen (damit sie auch im Marketplace erscheinen), Installation und Entwicklerhinweise werden im Marketplace ausgeblendet, Fehlerbehebung. Der Changelog bleibt auf Deutsch.

### Behoben
- **iOS (App und Safari): Slider funktionierten nicht, und ein Tipp ließ die Seite an den Anfang springen.** Drei Ursachen:
  - Die Karte hat bei jeder Änderung auch das `ha-card`-Element neu erzeugt. Das zeichnet seinen Inhalt verzögert, die Karte war dadurch kurz nur 26 px hoch, und Safari (ohne Scroll-Verankerung) sprang an den Seitenanfang. Jetzt bleibt `ha-card` bestehen.
  - Die Größe (`scale`) lief über CSS `zoom`, das WebKit bei Touch-Koordinaten anders behandelt als Chrome. Jetzt rechnet die Karte alle Maße über CSS-Variablen um; das Aussehen ist pixelgleich.
  - Bei einer seitlichen Wischbewegung auf einem Slider verhindert die Karte jetzt ausdrücklich das Scrollen der Seite, damit iOS die Geste nicht abbricht. Senkrechtes Wischen scrollt weiter die Seite.
- **iOS: Die Seite sprang auch beim normalen Scrollen zwischendurch an den Anfang.** Die Karte hat bei jeder Zustandsänderung im Raum ihren ganzen Inhalt neu aufgebaut, auch wenn ein Sensor nur denselben Wert erneut meldete. Jetzt vergleicht sie den neuen Inhalt mit dem bestehenden und ändert nur, was wirklich anders ist: Ein neuer Sensorwert ändert genau einen Text, ein unveränderter Wert gar nichts. Kacheln, Slider und Icons bleiben dieselben Elemente; Fokus und Scrollposition der Szenenreihe bleiben erhalten.
- Lange Einzelwörter wie „Schreibtischlampe“ oder „Sonnenuntergang“ brachen in schmalen Kacheln mitten im Wort um. Die Karte setzt jetzt die Sprache für die Silbentrennung und verkleinert die Schrift eines solchen Namens notfalls etwas (bis 80 %), damit das Wort ganz bleibt. Erst darunter wird umgebrochen.

### Sicherheit
- **Farben aus der Konfiguration werden geprüft**, bevor die Karte sie verwendet (`scene_colors`). Erlaubt sind Hex-Werte (`#rgb`, `#rrggbb`, auch mit Alpha), CSS-Farbnamen, `rgb()`/`hsl()` mit Zahlen und Theme-Variablen wie `var(--red-color)`. Alles andere wird ignoriert, der Szenen-Kreis bekommt dann seine Standardfarben.
- Werte, die eine Integration für eine Lampe meldet (Farbe, Farbtemperatur, Kelvin-Bereich), gelangen nur noch als Zahlen in die Karte.

### Entwicklung
- **Automatische Tests:** Bei jedem Push prüft GitHub den Code (ESLint) und führt Tests aus: Raum-Erkennung, Kacheln nach Lampen-Fähigkeit, Namen, Größe, Farbprüfung, Kontrast, Bedienung, gezielte Aktualisierung und Editor. Dieselben Tests laufen ohne Node auch im Browser (`dev/tests.html`).
- Die Testseite ohne Internet liegt jetzt in `dev/`, `demo/` ist die Live-Demo.
- Workflows: `actions/checkout@v7` (die Node-20-Warnung ist weg), die HACS-Prüfung läuft ohne Schreibrechte (`permissions: {}`).

## v0.1.0-beta.1

Erste Vorab-Version.

### Neu
- Raumkarte im Stil der Hue-App: Kopfzeile im Farbverlauf der eingeschalteten Lampen mit Schalter für alle Lichter und Raumhelligkeit, Szenen als Farbkreise, Lampen-Kacheln, Schalter und Geräte, Rollläden, Sensoren. Jede Bedienung passiert in der Karte, ohne Popups.
- **Raum wählen, fertig:** Entitäten des Raums werden automatisch geladen, direkt oder über ihr Gerät. Versteckte und Diagnose-Entitäten sowie Lichtgruppen werden weggelassen; `exclude_entities` und `include_entities` passen die Auswahl an.
- **Kacheln nach Fähigkeit:** Ein/Aus, Helligkeit, Weißtöne im Kelvin-Bereich der Lampe, Farben – je nach `supported_color_modes`.
- **Visueller Editor** mit Raum-Auswahl, Liste der gefundenen Entitäten zum Abwählen und Entitäten aus anderen Räumen.
- Eintrag in der Kartenauswahl mit Vorschau, Vorschlag der Karte beim Auswählen einer Lampe mit Raum.
- Deutsch und Englisch, helles und dunkles Design über das Home-Assistant-Theme, bedienbar mit Tastatur und Screenreader.
- Release-Workflow, der die Version aus dem Tag in die Karte schreibt und die Datei an das Release hängt.
