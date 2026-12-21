# D7 Wunden - Konsolidierung

[Zum Schulrundgang und zum Fall Germanier](https://oliverreinicke.github.io/D7-Wunden-Konsolidierung/)

**FaGe · 4. Semester · Unterrichtstag 1 · Atelier 5**  
Plane für die Einzelarbeit rund 25–35 Minuten ein. Für das Nachüben kannst du dir zusätzlich Zeit nehmen.

Herr Germanier ist 79 und möchte nach einer längeren Krankheit wieder mobiler werden. Was hat sein Wunsch, im Wohnzimmer zu frühstücken, mit der Wunde am Steissbein zu tun?

## Dein Auftrag

1. Starte am Schuleingang. Gehe zum Atelier 5 oder wähle die Abkürzung. Nur dort findest du die Lernstationen.
2. Öffne **Stationen**. Unter **Fall und Fachwissen** findest du beide Whiteboards und den Lernfilm. Wähle am Whiteboard **Fall & Umfeld** einen der fünf Blickwinkel. Vergleiche die allgemeine Aussage mit der Situation von Herrn Germanier. Unterscheide Angaben aus dem Fall von Vermutungen.
3. Klicke auf eine Person im Raum oder wähle sie unter **Gespräche und Fragen** aus. Du siehst bei jeder Person, wie viele Aufgaben du schon beantwortet hast. Nach einer Pause kannst du bei der nächsten offenen Frage weitermachen.
4. Am Whiteboard **Wundwissen** gibt es vier Themen. Vergleiche die **Wundarten**, den **Verlauf** und die beiden Möglichkeiten für den **Verschluss**. Unter **Phasen** kannst du zuerst die Abbildungen selbst benennen. Decke die Begriffe auf und springe zum passenden Filmkapitel. Diese Übung ist unbewertet. Der 48-sekündige Lernfilm hat deutsche Sprachausgabe und Untertitel. Mit **Grossansicht** kannst du den Film im ganzen Fenster anschauen. Wähle im Player das Tempo (0,8×, 1× oder 1,25×). Du kannst den Ton auch ausschalten. Die schematische Animation zeigt eine andere, tiefere Wunde.
5. Öffne über die Punkteanzeige **Mein Ergebnis**. Lies die Begründungen und übe offene Fragen nochmals. Erkläre danach einer zweiten Person, welche Information du beim nächsten Kontakt mit Herrn Germanier erfragen würdest und weshalb.

| Gespräch | Schwerpunkt | Aufgaben |
| --- | --- | ---: |
| Lara, FaGe-Lernende | Mobilität, Selbstbestimmung, Umfeld und Teilhabe | 10 |
| Noah, FaGe-Lernender | Wundarten, Verlauf und Wundverschluss | 10 |
| Frau Keller, Lehrperson | Wundheilung, Beobachtung und Übergabe | 10 |

## Wie die Auswertung funktioniert

Die 12 Wissensfragen und 18 Vernetzungsfragen geben je einen Punkt. Jede vollständig richtige Antwort im ersten Versuch zählt. Bei sieben Mehrfachauswahlen brauchst du alle richtigen Antworten, bei der Sortieraufgabe die richtige Abfolge. Die Antwortmöglichkeiten werden gemischt.

Nach jeweils fünf Aufgaben pro Gespräch siehst du eine Zwischenbilanz. Bei einer falschen Antwort führt ein Link zur passenden Stelle auf dem Whiteboard oder im Film. Über **Zurück zur Antwort** kommst du zu deiner Auswahl und der Begründung zurück. Das funktioniert auch im Rückblick. Das Fehlertraining hält separat fest, welche Aufgaben du danach lösen konntest. Es verändert die ursprüngliche Punktzahl nicht. Das Spiel dient der Selbstkontrolle und vergibt keine Note.

Der Lernstand bleibt im lokalen Speicher dieses Browsers, sofern dieser verfügbar ist. Das Spiel verlangt keine Anmeldung und versendet keine Antworten. Auf gemeinsam genutzten Geräten kannst du unter **Mein Ergebnis** einen neuen Durchgang starten.

## Technik

Mit WASD gehen und mit gedrückter Maustaste die Blickrichtung ändern. Auf dem Touchscreen den Steuerkreis nutzen und zum Umsehen über das Bild streichen. Im Atelier öffnet auch die Taste E die Stationsübersicht. Geräte ohne WebGL können die [Bildansichten](https://oliverreinicke.github.io/D7-Wunden-Konsolidierung/?bilder=1) und dort im Atelier 5 die Schaltfläche **Stationen** nutzen.

Eigenständige Fassung des FaGe Campus mit angenäherten Räumen. Die Figuren und die illustrative Gesprächsszene sind fiktiv und KI-generiert. Im Atelier stehen drei fest ausgerichtete Körper, deren Form aus den Konturen der Vorder- und Seitenansichten abgeleitet wird. Die ursprünglichen Gesichter aus `team.png` bleiben in der Frontansicht und in den Gesprächsfenstern erhalten. Fünf ergänzende Ansichten liefern die Texturen für andere Blickrichtungen. Bei einzelnen Winkeln können Übergänge sichtbar sein.

Die schematischen Wundabbildungen wurden für diese Übung neu gezeichnet. Die deutsche Sprachaufnahme wurde mit dem freien Sprachmodell [Piper, Thorsten high](https://huggingface.co/rhasspy/piper-voices/tree/main/de/de_DE/thorsten/high) erzeugt. Der Film spielt die fertige Tonspur lokal im Browser ab. Audio und Animation bleiben bei Kapitelwechsel und Pause synchron. Alle für das Spiel benötigten Dateien liegen in diesem Projekt. Für den lokalen Betrieb im Projektverzeichnis `python3 -m http.server 8000` starten und im Browser `http://localhost:8000/` öffnen. Die 3D-Darstellung verwendet [Three.js](LICENSE-Three.txt).

## Fachliche Orientierung

Die Fallarbeit orientiert sich an den Aufträgen 1.1 bis 1.3 des ersten Unterrichtstags. Die Lehrmittelhinweise im Spiel stammen aus diesen Aufträgen. Für den Praxisalltag gelten der individuelle Pflegeplan, die betrieblichen Vorgaben und die eigenen Kompetenzen.

- [Öffentliches Gesundheitsportal Österreich – Wunden und Wundversorgung](https://www.gesundheit.gv.at/krankheiten/verletzungen/wunden-wundheilung.html)
- [Initiative Chronische Wunden – Definitionen](https://www.icwunden.de/wundwissen/standards-definitionen/)
- [NPIAP – Einteilung von Druckverletzungen](https://npiap.com/resource/resmgr/online_store/npiap_pressure_injury_stages.pdf)
- [NICE – Dekubitusprophylaxe und Versorgung](https://www.nice.org.uk/guidance/cg179/chapter/Recommendations)
- [NCBI Bookshelf – Phases of Normal Wound Healing](https://www.ncbi.nlm.nih.gov/books/NBK248356/)
