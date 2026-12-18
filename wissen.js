// Unterrichtstag 1 · Nur im Atelier 5. Reihenfolge der Antworten wird je Durchgang gemischt.
export const fall = 'Herr Germanier ist 79. Nach einer Grippe verbrachte er mehrere Wochen fast nur im Bett. Am Steissbein hat er einen runden Dekubitus der Kategorie 2, etwa 4 cm im Durchmesser. Ihn belastet, dass er so wenig mobil ist. FaGe Daniela Stüssi unterstützt ihn bei der Körperpflege und wechselt den Verband nach Vorgabe.';
export const tafeln = [
 {name:'Fall & Umfeld',sub:'Auftrag 1.1',title:'Was fehlt Herrn Germanier?',text:fall,
 notes:[
 ['Körper','Bleibt eine Stelle unter Druck, kann die Versorgung des Gewebes leiden. Scherkräfte können den Schaden verstärken. Was erschwert ihm, seine Position zu wechseln?'],
 ['Seele und Selbstbild','Eine Wunde kann Schlaf, Stimmung, Schamgefühl und Selbstständigkeit beeinflussen. Was ihn selbst beschäftigt, erfahren wir durch Nachfragen.'],
 ['Umfeld und Teilhabe','Kontakte, finanzielle Mittel, Zugang zu Hilfsmitteln und persönliche Gewohnheiten können den Alltag erleichtern oder erschweren. Welche Unterstützung will er?'],
 ['Wohnumgebung','Wie viel Platz gibt es am Bett? Ist der Weg zum Sessel frei? Licht, Platz und Hindernisse können beeinflussen, wie sicher jemand mobil ist.']
 ],foot:'Die vier Blickwinkel können sich überschneiden. Trenne Beobachtungen von Vermutungen.'},
 {name:'Wundwissen',sub:'Aufträge 1.2 und 1.3',title:'Wundarten und Heilung',text:'Entstehung, Verlauf und Art des Verschlusses beschreiben verschiedene Eigenschaften einer Wunde.',
 notes:[
 ['Wie ist sie entstanden?','Reibung auf Asphalt kann eine Schürfwunde verursachen. Eine scharfe Klinge hinterlässt eher eine Schnittwunde, ein spitzer Nagel einen Stichkanal. Eine kleine Öffnung sagt wenig über dessen Tiefe.'],
 ['Wie verläuft die Heilung?','Eine frische Verletzung ist meist akut. Nach der Definition der ICW sind nach acht Wochen noch offene Wunden chronisch. Bestimmte Wunden wie ein Dekubitus gelten wegen der nötigen Ursachenbehandlung bereits von Beginn an als chronisch.'],
 ['Wie schliesst sie sich?','Primär heilen eng aneinanderliegende Wundränder, etwa bei einer unkomplizierten OP-Naht. Sekundär heilt ein offen bleibender Defekt. Bei tieferem Gewebeverlust füllt Granulationsgewebe die Lücke, während Hautzellen die Oberfläche bedecken.'],
 ['Welche Vorgänge erkennst du?','Nach der Blutstillung beseitigen Abwehrzellen Zellreste. In der Granulation entstehen feine Gefässe und Bindegewebe. Bei der Epithelisierung breiten sich Hautzellen über die Wundfläche aus. Die Vorgänge überlappen sich.']
 ],foot:'Der Film zeigt eine tiefere Wunde als separates Beispiel. Bei einem Dekubitus der Kategorie 2 ist kein Granulationsgewebe sichtbar.'}
];
const q=(tag,frage,optionen,loesung,grund,art='wahl')=>({tag,frage,optionen,loesung,grund,art});
export const team=[
 {name:'Lara',rolle:'FaGe-Lernende',thema:'Der Mensch hinter der Wunde',farbe:'#10675e',
 intro:'Ich wollte vorhin schon einen Vorschlag machen, als Herr Germanier sagte, wie sehr ihm das Aufstehen fehlt. Was würdest du ihm zuerst sagen?',
 nachfrage:'Was wissen wir über seinen Alltag?',
 antwort:'Nur, dass er seine Beweglichkeit vermisst. Ob er Schmerzen hat, wen er gerne sehen würde und welche Hilfe er möchte, müssen wir ihn fragen.',
 aufgaben:[
 q('Vernetzen','Herr Germanier sagt «Mich nervt, dass ich so viel im Bett bin.» Wie eröffnest du das Gespräch?',[
 '«Was fehlt Ihnen in Ihrem gewohnten Alltag im Moment am meisten?»',
 '«Ich erkläre Ihnen zuerst, warum Bewegung für die Haut wichtig ist.»',
 '«Soll ich Ihrer Familie sagen, dass Sie mehr Unterstützung brauchen?»'],[0],
 'Mit einer offenen Frage kann er selbst benennen, was ihn belastet. Danach lässt sich gemeinsam überlegen, ob Information oder Unterstützung sinnvoll wäre.'),
 q('Wissen','Welche zwei Angaben zum Fall sind belegt?',[
 'Er konnte das Bett längere Zeit nur selten verlassen.','Er möchte keinen Besuch mehr empfangen.','Am Steissbein besteht eine Wunde von etwa 4 cm Durchmesser.','Er empfindet beim Aufstehen starke Schmerzen.'],[0,2],
 'Dauernde Bettlägerigkeit ist hier nicht belegt, eingeschränkte Mobilität schon. Schmerzen und ein möglicher Rückzug sind wichtige Fragen, aber keine bekannten Tatsachen.','mehr'),
 q('Vernetzen','Warum verdient gerade die Stelle am Steissbein besondere Aufmerksamkeit?',[
 'Über dem Knochen kann anhaltender Druck das Gewebe schädigen. Beim Rutschen kommen Scherkräfte hinzu.',
 'Die Grippe bestimmt, an welcher Stelle die Haut aufbricht. Der Druck beeinflusst erst den späteren Verlauf.',
 'Die Wunde ist rund. Aus dieser Form lässt sich ableiten, dass Reibung allein die Ursache war.'],[0],
 'Wenig Bewegung kann die Druckdauer verlängern. Form oder Grippe allein erklären keinen Dekubitus. Deshalb gehört die individuelle Druckentlastung zum Pflegeplan.'),
 q('Vernetzen','Neue Information im Übungsfall. Der Rollator passt nicht zwischen Bett und Schrank. Ein geliebtes Treffen fällt deshalb aus. Welche Zuordnung trifft am besten zu?',[
 'Der enge Weg betrifft die Wohnumgebung, das verpasste Treffen die soziale Teilhabe.',
 'Beides gehört zu den körperlichen Faktoren, weil für beide Situationen Bewegung nötig ist.',
 'Der enge Weg ist ein seelischer Faktor, das Treffen betrifft vor allem die Wohnumgebung.'],[0],
 'Ein räumliches Hindernis kann soziale Folgen haben. Ob Herr Germanier das Treffen vermisst, klärst du mit ihm.'),
 q('Vernetzen','Er möchte wieder im Wohnzimmer frühstücken. Welche zwei Schritte verbinden sein Ziel mit dem Schutz der Haut?',[
 'Mit ihm besprechen, welche Unterstützung er auf dem Weg braucht.',
 'Die gesamte Frühstückszeit auf demselben Platz einplanen, damit der Verband in Ruhe bleibt.',
 'Die Mobilisation und Druckentlastung mit ihm gemäss Pflegeplan abstimmen.',
 'Erst wieder über das Frühstück sprechen, wenn die Haut vollständig geschlossen ist.'],[0,2],
 'Sein Ziel gibt die Richtung vor. Sicherheit, Belastbarkeit und die geplante Entlastung am Steissbein entscheiden mit, wie der Weg und das Sitzen gestaltet werden.','mehr')
 ]},
 {name:'Noah',rolle:'FaGe-Lernender',thema:'Wundarten und Heilung',farbe:'#a4482c',
 intro:'Ich habe zwei Notizen auf meinem Blatt. «Akut» und «sekundär». Geht beides auf einmal? Lass uns die Beispiele sortieren.',
 nachfrage:'Was steht auf den Fallkarten?',
 antwort:'Eine Abschürfung nach einem Sturz, ein Stich durch einen Nagel und ein vernähter Schnitt. Ich trenne jetzt die Ursache von der Frage, wie die Wunde sich schliesst.',
 aufgaben:[
 q('Wissen','Ein Kind rutscht mit dem Knie über Asphalt. Die oberste Hautschicht ist grossflächig abgetragen. Wie heisst diese Verletzung?',[
 'Schürfwunde','Stichwunde','Schnittwunde','Quetschwunde'],[0],
 'Beim Gleiten reibt die raue Fläche die Haut ab. Ein Stich entsteht durch Eindringen, ein Schnitt durch eine scharfe Kante.'),
 q('Vernetzen','Nach einem Tritt auf einen Nagel ist am Fuss nur eine winzige Öffnung sichtbar. Welcher Schluss ist zulässig?',[
 'Auch ein tiefer Stichkanal kann an der Hautoberfläche eine kleine Eintrittsöffnung haben.',
 'Der sichtbare Durchmesser reicht aus, um die Tiefe des Stichkanals abzuschätzen.',
 'Eine kleine Öffnung spricht dafür, dass die tieferen Strukturen unverletzt geblieben sind.'],[0],
 'Die Oberfläche zeigt nicht, welche Strukturen der Nagel erreicht hat. Eine solche Verletzung zeitnah weiterleiten und beurteilen lassen.'),
 q('Wissen','Bei welchem Beispiel erwartest du am ehesten eine primäre Wundheilung?',[
 'Nach einer Operation liegen die vernähten Wundränder bei ungestörtem Verlauf eng aneinander.',
 'Nach einem Unfall fehlt ein Stück Gewebe. Die Wunde bleibt offen und füllt sich allmählich.',
 'Eine flächige Schürfwunde schliesst sich von den Rändern und erhaltenen Hautinseln her.'],[0],
 'Bei der primären Heilung liegen die Wundränder eng aneinander. Der offene Defekt mit Gewebeverlust heilt sekundär.'),
 q('Vernetzen','Gestern hat jemand ein Stück Haut und tieferes Gewebe verloren. Der Defekt wird offen zur Heilung belassen. Welche zwei Begriffe passen heute?',[
 'Akut','Chronisch allein wegen der Tiefe','Primäre Heilung','Sekundäre Heilung'],[0,3],
 'Die Verletzung ist frisch und akut. Weil der Defekt offen heilt, ist die Heilung sekundär. «Akut» benennt den Verlauf, «sekundär» die Art der Heilung.','mehr'),
 q('Wissen','Wie ordnet die Initiative Chronische Wunden (ICW) einen neu festgestellten Dekubitus ein?',[
 'Bereits als chronisch, weil neben der Wunde die Ursache behandelt werden muss.',
 'Erst nach acht Wochen als chronisch, unabhängig von der Wundursache.',
 'Erst als chronisch, sobald tiefere Gewebeschichten sichtbar sind.'],[0],
 'Die ICW nennt eine allgemeine Zeitgrenze von acht Wochen und zusätzlich ursachenbezogene Ausnahmen. Beim Dekubitus muss der Druck von Anfang an berücksichtigt werden.')
 ]},
 {name:'Frau Keller',rolle:'Lehrperson',thema:'Fallbesprechung',farbe:'#364c75',
 intro:'Sie haben zwei unterschiedliche Wunden vor sich. Können Sie erklären, was jeweils heilt und welche Beobachtung Sie weitergeben würden?',
 nachfrage:'Welche Wunden vergleichen wir?',
 antwort:'Im Film sehen Sie eine tiefe Wunde mit Gewebeverlust. Herr Germanier hat einen oberflächlicheren Dekubitus der Kategorie 2. Die beiden Beispiele müssen Sie auseinanderhalten.',
 aufgaben:[
 q('Wissen','Ordne die drei Schwerpunkte so, wie sie im vereinfachten Dreiphasenmodell im Film vorgestellt werden. Tippe sie der Reihe nach an.',[
 'Exsudation und Reinigung','Granulation und Gewebeaufbau','Epithelisierung und Oberflächenverschluss'],[0,1,2],
 'Im vereinfachten Dreiphasenmodell steht zuerst die Reinigung im Vordergrund. Neues Gewebe entsteht und Epithelzellen bedecken die Fläche. Die Vorgänge können sich überlappen.','folge'),
 q('Wissen','In einer frischen Wunde beseitigen Abwehrzellen Zellreste. Welcher Schwerpunkt passt dazu?',[
 'Exsudations- und Reinigungsphase','Granulationsphase','Epithelisierungsphase'],[0],
 'Die Abwehrzellen helfen bei der Reinigung. Flüssigkeit allein verrät weder sicher die Phase noch beweist sie eine Infektion.'),
 q('Vernetzen','Bei der tieferen Wunde aus dem Film wächst feinkörniges rotes Gewebe vom Grund her. Am Rand wird eine dünne neue Hautschicht sichtbar. Welche Erklärung passt?',[
 'Granulation und Epithelisierung können in verschiedenen Bereichen gleichzeitig ablaufen.',
 'Die Epithelisierung ist schon überall abgeschlossen, weil am Rand neue Haut sichtbar ist.',
 'Das körnige Gewebe ist die neue Oberhaut, der feine Saum am Rand ist Granulationsgewebe.'],[0],
 'Gefässreiches Granulationsgewebe füllt den tieferen Defekt. Epithelzellen bedecken die Oberfläche. Die Wunde muss nicht an jeder Stelle gleich weit sein.'),
 q('Vernetzen','Zurück zu Herrn Germanier. Ein Eintrag lautet «Dekubitus Kategorie 2 mit sichtbarem Granulationsgewebe». Wie gehst du mit dem Widerspruch um?',[
 'Den Befund beschreiben und die Kategorie mit der Pflegefachperson klären.',
 'Den Eintrag übernehmen, weil bei einem Dekubitus der Kategorie 2 Granulationsgewebe zu erwarten ist.',
 'Die Kategorie aus dem Durchmesser von 4 cm selbst neu festlegen und den Eintrag ersetzen.'],[0],
 'Bei Kategorie 2 liegt ein Teilverlust der Haut mit freiliegender Dermis vor. Sichtbares Granulationsgewebe passt nicht dazu. Der Durchmesser allein bestimmt die Kategorie nicht.'),
 q('Vernetzen','Neue Situation beim Verbandwechsel. Herr Germanier meldet stärkere Schmerzen. Im Vergleich zu gestern ist der Wundrand gerötet und wärmer. Welche Übergabe ist am präzisesten?',[
 '«Herr Germanier meldet mehr Schmerzen. Der Rand ist röter und wärmer als gestern. Schauen wir jetzt gemeinsam nach?»',
 '«Der Wundrand ist wärmer und die Schmerzen nehmen zu. Ich dokumentiere eine gesicherte Infektion und melde sie beim Abendrapport.»',
 '«Der Wundrand sieht heute anders aus. Ich vermerke das im Bericht und bitte den nächsten Dienst um einen Vergleich.»'],[0],
 'Du benennst den Vergleich, die Aussage des Betroffenen und den konkreten Klärungsbedarf. Neue Warnzeichen zeitnah melden und dokumentieren. Die Beobachtung allein sichert keine Diagnose.')
 ]}
];


// Zweite Gesprächshälfte – weiterführende Fälle und Perspektivenwechsel
team[0].aufgaben.push(
 q('Wissen','Welche Angabe beschreibt am ehesten einen seelischen Einfluss auf den Alltag mit einer Wunde?',[
 'Die Person schämt sich, weil der Verband sichtbar ist.','Die Wohnung ist über eine steile Treppe erreichbar.','Die Person kann die Kosten für eine Gehhilfe kaum aufbringen.','Die Person kann das Bein nur wenig belasten.'],[0],
 'Scham betrifft das eigene Erleben. Die Treppe ist ein Merkmal der Umgebung, die Kosten betreffen die wirtschaftliche Situation und die Belastbarkeit den Körper.'),
 q('Vernetzen','Angenommen, Herr Germanier isst seit der Grippe kaum noch. Welche zwei Aussagen gehören in die Fallbesprechung?',[
 'Die tatsächliche Nahrungsaufnahme und mögliche Gründe sollten wir erfragen und weitergeben.',
 'Die Wundgrösse gibt uns genügend Auskunft über seinen Ernährungszustand.',
 'Eine unzureichende Energie- und Eiweissversorgung kann die Gewebereparatur beeinträchtigen.',
 'Ein reduzierter Appetit beweist, dass die Wunde infiziert ist.'],[0,2],
 'Gewebeaufbau braucht Energie und Baustoffe. Appetit und tatsächliche Aufnahme unterscheiden sich. Beobachtungen werden im Team besprochen, damit der Bedarf abgeklärt werden kann.','mehr'),
 q('Vernetzen','Beim Verbandwechsel bittet Herr Germanier, die Zimmertür zu schliessen. Wie reagierst du?',[
 '«Gerne. Ich schliesse die Tür und decke Sie während der Pflege so weit wie möglich zu.»',
 '«Ich ziehe die Decke höher. Die Tür lasse ich offen, falls jemand aus dem Team vorbeikommt.»',
 '«Wir sind gleich fertig. Möchten Sie beim nächsten Mal einen anderen Termin?»'],[0],
 'Eine Wunde am Steissbein berührt die Intimsphäre. Sein Wunsch ist eindeutig und kann unmittelbar berücksichtigt werden.'),
 q('Wissen','Ein Klient kann sich die Fahrt zur Wundsprechstunde nicht leisten. Welcher Faktor ist hier ausdrücklich genannt?',[
 'Wirtschaftliche Belastung','Fehlendes Wissen über die Wunde','Fehlende Motivation','Körperliche Erschöpfung'],[0],
 'Die Kosten erschweren den Zugang zur Versorgung. Aus der Geldfrage lässt sich keine Aussage über Wissen oder Motivation ableiten.'),
 q('Vernetzen','Frau Berger verzichtet auf Treffen, weil sie Sorge hat, der Verband könne durchfeuchten. Welche Verbindung erklärt ihre Situation?',[
 'Die Sorge um den Verband kann dazu führen, dass sie sich zurückzieht.',
 'Die abgesagten Treffen deuten auf eine Zunahme der Wundtiefe hin.',
 'Die ausbleibenden Treffen beweisen, dass sie keine Kontakte mehr möchte.'],[0],
 'Die Sorge betrifft ihr Erleben, der Verzicht ihre Teilhabe. Frag nach, welche Unterstützung sie möchte und ob es aktuell Probleme mit dem Verband gibt.')
);
team[1].aufgaben.push(
 q('Wissen','Eine Glasscherbe hinterlässt beim Abrutschen eine geradlinige Verletzung mit glatten Wundrändern. Welche Wundart liegt am nächsten?',[
 'Schnittwunde','Schürfwunde','Quetschwunde','Bisswunde'],[0],
 'Die scharfe Glaskante und die glatten Ränder sprechen für einen Schnitt. Aus dem äusseren Bild lässt sich die Tiefe nicht sicher bestimmen.'),
 q('Vernetzen','Frau Frei kommt nach einer Operation zurück. Ihre Naht ist frisch, die Wundränder liegen bündig an. Welche zwei Beschreibungen passen bei ungestörtem Verlauf?',[
 'Akute Wunde','Chronische Wunde aufgrund der Operation','Primäre Wundheilung','Sekundäre Wundheilung aufgrund der Fäden'],[0,2],
 'Die OP-Wunde ist neu. Die eng adaptierten Ränder ermöglichen primäres Heilen. Die Fäden halten die Ränder zusammen.','mehr'),
 q('Wissen','Was unterscheidet primäre und sekundäre Heilung am zuverlässigsten?',[
 'Ob ein offener Defekt bleibt oder die Ränder anliegen.',
 'Ob die Wunde am Rumpf oder an einer Extremität liegt.',
 'Ob die Person einen Verband trägt oder keinen benötigt.',
 'Ob zum Zeitpunkt der Verletzung Blut sichtbar war.'],[0],
 'Entscheidend ist, wie sich der Defekt schliesst. Ein Verband kann bei beiden Heilungsarten vorkommen.'),
 q('Vernetzen','Eine Unfallwunde ist seit neun Wochen nicht verschlossen. Welche Aussage passt zur zeitbezogenen Definition der ICW?',[
 'Sie erfüllt nun das zeitliche Kriterium einer chronischen Wunde.',
 'Die Unfallursache schliesst eine chronische Wunde aus.',
 'Erst das Vorliegen einer Infektion entscheidet, ob sie chronisch ist.'],[0],
 'Nach der ICW gilt eine nach acht Wochen noch offene Wunde als chronisch. Auch eine anfangs akute Wunde kann so einen chronischen Verlauf nehmen.'),
 q('Vernetzen','Eine Kollegin sagt «Die Wunde ist unter dem Verband, also ist sie verschlossen und heilt primär.» Was erwiderst du?',[
 '«Er deckt die Wunde ab. Für die Heilungsart zählt, wie die Wundränder anliegen.»',
 '«Genau. Solange der Verband trocken bleibt, liegen die Wundränder aneinander.»',
 '«Es ist umgekehrt. Sobald ein Verband nötig ist, bleibt ein Gewebedefekt offen.»'],[0],
 'Ein äusserlich abgedeckter Defekt kann unter dem Verband offen und sekundär heilen. Abdecken und Wundverschluss sind zwei verschiedene Dinge.')
);
team[2].aufgaben.push(
 q('Wissen','Was geschieht bei der Blutstillung am Anfang des Films?',[
 'Blutplättchen und ein Fibrinnetz tragen zum Gerinnsel bei.',
 'Neue Gefässe füllen den gesamten Defekt aus.',
 'Eine neue Oberhaut überzieht bereits die ganze Wundfläche.'],[0],
 'Blutplättchen und Fibrin stabilisieren den Wundverschluss zunächst durch ein Gerinnsel. Neu gebildete Haut ist das noch nicht.'),
 q('Wissen','Welche zwei Vorgänge kennzeichnen die Granulation in der tieferen Beispielwunde?',[
 'Feine Blutgefässe wachsen ein.','Neues Bindegewebe füllt den Defekt zunehmend auf.',
 'Ein Gerinnsel stoppt unmittelbar die frische Blutung.','Die ausgereifte Narbe erreicht ihren Endzustand.'],[0,1],
 'Granulationsgewebe ist gefässreiches, neu gebildetes Bindegewebe. Die Blutstillung steht zu Beginn und der Umbau des Narbengewebes später im Vordergrund.','mehr'),
 q('Vernetzen','Im Film ist die Oberfläche wieder geschlossen. Bedeutet das, dass das Gewebe darunter fertig umgebaut ist?',[
 'Nein. Die Narbe kann unter der geschlossenen Hautoberfläche weiterreifen.',
 'Ja. Sobald die Oberfläche zu ist, endet der Gewebeumbau.',
 'Nein. Erst nach dem Oberflächenverschluss beginnt die Blutstillung.'],[0],
 'Ein geschlossener Hautüberzug und die Festigkeit des darunterliegenden Gewebes sind verschiedene Dinge. Die Narbe verändert sich weiter.'),
 q('Vernetzen','Ein Verband enthält etwas klare Wundflüssigkeit. Weitere Angaben fehlen. Welche zwei Einschätzungen sind vertretbar?',[
 'Für die Beurteilung zählen unter anderem Menge, Aussehen und Veränderung im Verlauf.',
 'Die klare Flüssigkeit beweist eine störungsfreie Heilung.',
 'Wundflüssigkeit allein erlaubt keine sichere Zuordnung zu einer einzigen Phase.',
 'Die Flüssigkeit belegt, dass bereits eine Infektion vorliegt.'],[0,2],
 'Exsudat kann im Heilungsverlauf auftreten. Erst weitere Beobachtungen an der Wunde und bei der Person erlauben eine genauere Einschätzung.','mehr'),
 q('Vernetzen','Herr Germanier sagt beim Aufstehen «Das geht heute schlechter als gestern.» Womit verbindest du seine Aussage in der Übergabe?',[
 'Mit seinem heutigen Hilfebedarf, möglichen Schmerzen und der Frage, ob die Druckentlastung klappt.',
 'Mit seiner bisherigen Wundgrösse, aus der sich sein aktueller Hilfebedarf ablesen lässt.',
 'Mit der Vermutung, er lehne die Mobilisation ab, weil ihm die Bedeutung von Bewegung unklar ist.'],[0],
 'Wenn er seine Position weniger gut selbst wechseln kann, kann die Druckbelastung zunehmen. Erfrage die Gründe, beobachte die Veränderung und stimme das weitere Vorgehen mit dem Team ab.')
);
