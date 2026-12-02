# Datenschutzerklärung

**Zuletzt aktualisiert: 13. Oktober 2026**

---

## 1. Überblick

Diese Datenschutzerklärung erläutert, wie die Internet Privacy Foundation („IPF“, „wir“, „uns“ oder „unser“) im Zusammenhang mit White Noise (dem „Dienst“) Informationen erhebt, verwendet und offenlegt.

White Noise fungiert als Oberfläche für das Marmot-Protokoll – ein Ende-zu-Ende-verschlüsseltes Protokoll für private Nachrichten, das auf Nostr aufbaut. Anders als allgemeine Nostr-Clients ist White Noise speziell für private, verschlüsselte Gruppennachrichten konzipiert. Nachrichten, die über den Dienst gesendet werden, werden mit dem Protokoll Messaging Layer Security (MLS) verschlüsselt und können weder von IPF noch von Relay-Betreibern gelesen werden.

Diese Datenschutzerklärung gilt nur für Informationen, die über von IPF kontrollierte Infrastruktur verarbeitet werden. Im Sinne des anwendbaren Datenschutzrechts handelt die Internet Privacy Foundation für Informationen, die über von IPF kontrollierte Infrastruktur verarbeitet werden, als Verantwortliche, sofern nichts anderes angegeben ist. IPF ist eine Non-Profit-Gesellschaft (nonprofit corporation) nach dem Recht des US-Bundesstaats Wyoming.

---

## 2. Begriffsbestimmungen

**„Ende-zu-Ende-Verschlüsselung“** bezeichnet das kryptografische Verfahren, bei dem Nachrichten auf dem Gerät des Absenders verschlüsselt werden und nur von den vorgesehenen Empfängern entschlüsselt werden können. IPF kann den Inhalt verschlüsselter Nachrichten, die über den Dienst übertragen werden, nicht lesen.

**„Extern gehostete Inhalte“** bezeichnet alle Medien, auf die in einem Nostr-Ereignis verwiesen wird und die auf Infrastruktur Dritter gespeichert sind.

**„Von IPF kontrollierte Infrastruktur“** bezeichnet die White-Noise-Apps, Websites, APIs, Relays, den Medienspeicher und sonstige Systeme, die IPF gehören oder von IPF kontrolliert werden.

**„Marmot-Protokoll“** bezeichnet das auf MLS basierende verschlüsselte Gruppennachrichtenprotokoll, das auf Nostr aufbaut und vom Dienst für private Kommunikation verwendet wird.

**„MLS“** bezeichnet das Protokoll Messaging Layer Security (RFC 9420), einen IETF-Standard für Ende-zu-Ende-verschlüsselte Gruppennachrichten. MLS bietet Forward Secrecy und Post-Compromise Security. Das bedeutet, dass die Kompromittierung aktueller Schlüssel vergangene Nachrichten nicht offenlegt und die Offenlegung künftiger Nachrichten begrenzt.

**„Nostr“** bezeichnet das dezentrale Protokoll „Notes and Other Stuff Transmitted by Relays“, mit dem Nutzer Inhalte mithilfe kryptografischer Schlüsselpaare und signierter Nachrichten veröffentlichen, abrufen und überprüfen können.

**„Nostr-Ereignis“** bezeichnet ein kryptografisch signiertes Datenobjekt, das über das Nostr-Protokoll veröffentlicht wird. Ein Nostr-Ereignis kann einen öffentlichen Schlüssel, einen Zeitstempel, eine Ereignisart (Event Kind), Inhalt, Tags, Metadaten und eine digitale Signatur enthalten. Nach der Verbreitung können Nostr-Ereignisse auf mehreren unabhängigen Relays gespeichert oder repliziert werden, auch auf Relays, die IPF weder besitzt noch kontrolliert.

**„Nostr-Schlüsselpaar“** bezeichnet das kryptografische Paar aus öffentlichem und privatem Schlüssel, mit dem Nostr-Ereignisse erstellt, signiert und authentifiziert werden. Der öffentliche Schlüssel dient im gesamten Nostr-Protokoll als Kennung des Nutzers; der private Schlüssel wird benötigt, um Ereignisse zu signieren und die Urheberschaft nachzuweisen.

**„Relay“** bezeichnet einen Server, der das Nostr-Protokoll implementiert, um Nostr-Ereignisse zu empfangen, zu speichern, zu indizieren oder weiterzuverteilen. Einige Relays werden von IPF betrieben, andere von unabhängigen Dritten.

**„Nutzerinhalte“** bezeichnet alle Nostr-Ereignisse, verschlüsselten Nachrichten, Medien, Metadaten, Profilinformationen und sonstigen Materialien, die ein Nutzer über den Dienst übermittelt, veröffentlicht oder anderweitig zugänglich macht.

**„Nutzungs- und Telemetriedaten“** bezeichnet die in Abschnitt 6 beschriebene optionale Weitergabe von Produktanalysen und Telemetrie. Sie ist standardmäßig ausgeschaltet und wird über eine einzige Auswahl in der App gesteuert.

**„Gruppendiagnoseprotokoll“** bezeichnet eine optionale lokale Diagnosedatei, die Vorgänge auf Protokollebene in Gruppen und bei Nachrichten aufzeichnet und dazu dient, Probleme bei der Zustellung oder beim Gruppenzustand zu untersuchen. Die Gruppendiagnoseprotokollierung ist standardmäßig ausgeschaltet, erfordert eine eigene, gesonderte Einwilligung und ist in Abschnitt 7 beschrieben.

---

## 3. Nicht verwahrende Konzeption

White Noise ist als nicht verwahrende (non-custodial) Anwendung konzipiert. IPF speichert Ihren privaten Nostr-Schlüssel nicht und führt auch kein herkömmliches Konto in Ihrem Namen. Ihre Interaktionen mit dem Dienst sind Ihrem öffentlichen Schlüssel und den Nostr-Ereignissen zugeordnet, die Sie veröffentlichen oder abrufen.

Ihr privater Nostr-Schlüssel wird lokal auf Ihrem Gerät erzeugt und gespeichert. Sie sind dafür verantwortlich, Ihren privaten Schlüssel zu sichern und sicher aufzubewahren. Wenn Sie den Zugriff auf Ihren privaten Schlüssel verlieren, kann IPF ihn nicht wiederherstellen.

Alle Gruppennachrichten werden mit dem Marmot-Protokoll Ende-zu-Ende-verschlüsselt. IPF kann den Inhalt Ihrer Nachrichten nicht lesen.

---

## 4. So funktioniert die App

White Noise läuft lokal auf Ihrem Gerät. Ihre privaten Schlüssel verlassen Ihr Gerät nie, und die gesamte Ver- und Entschlüsselung von Nachrichten findet auf dem Gerät statt. Die App kommuniziert mit den folgenden externen Systemen:

**Nostr-Relays.** Die App wird mit einer Reihe von Standard-Relays ausgeliefert, Sie können diese aber jederzeit hinzufügen, entfernen oder ersetzen. Relays speichern und leiten Nostr-Ereignisse weiter. IPF betreibt Relays, die nur die Ereignisarten akzeptieren, die White Noise für seine Funktion benötigt. Andere Relays werden von unabhängigen Dritten betrieben. Öffentliche Ereignisse, die auf von IPF betriebenen Relays veröffentlicht werden, sind öffentlich zugänglich; private Kommunikation wird als verschlüsselte Ereignisse gespeichert und übertragen. Wenn Sie sich mit einem Relay verbinden, kann dessen Betreiber – bei von IPF betriebenen Relays auch IPF – Ihre IP-Adresse, Verbindungsinformationen, Ereignis-Metadaten sowie die öffentlichen oder verschlüsselten Ereignisse einsehen, die Sie veröffentlichen oder abrufen. Der Nachrichteninhalt ist Ende-zu-Ende-verschlüsselt und für Relay-Betreiber nicht lesbar. Darüber hinaus werden Gruppennachrichten-Ereignisse mit kurzlebigen Nostr-Schlüsselpaaren statt mit Ihrem Identitätsschlüsselpaar veröffentlicht. Das verringert die direkte Verknüpfung mit Ihrem öffentlichen Identitätsschlüssel, beseitigt aber nicht die Informationen, die aus Verbindungsmetadaten verfügbar sind.

**Blossom-Server.** Die App nutzt Blossom-Server, um Mediendateien (etwa Bilder und Anhänge) zu hosten. Sie können Ihren eigenen Blossom-Server konfigurieren oder einen beliebigen öffentlich verfügbaren verwenden. IPF betreibt keine Blossom-Server. Wenn Sie Medien hochladen oder abrufen, kann der Betreiber des Blossom-Servers Ihre IP-Adresse einsehen.

Mediendateien fallen in Bezug auf den Datenschutz in zwei Kategorien. Profilbilder und andere öffentliche Profilmedien werden unverschlüsselt hochgeladen, da sie im Nostr-Netzwerk öffentlich sichtbar sein sollen. Medien, die in verschlüsselten Gruppenunterhaltungen geteilt werden, werden vor dem Hochladen Ende-zu-Ende-verschlüsselt – Betreiber von Blossom-Servern, die solche Dateien speichern, sehen nur Chiffretext und können den Inhalt nicht einsehen.

**Transponder (Push-Benachrichtigungen).** Wenn Sie Push-Benachrichtigungen aktivieren, verbindet sich die App mit Transponder, einem von IPF betriebenen Benachrichtigungs-Relay-Dienst. Transponder leitet verschlüsselte Benachrichtigungsereignisse an Ihr Gerät weiter. Benachrichtigungsanfragen werden mit kurzlebigen Nostr-Schlüsselpaaren gesendet, sodass IPF eine Benachrichtigungsanfrage nicht mit Ihrem öffentlichen Identitätsschlüssel verknüpfen kann. IPF kann Benachrichtigungs-Token entschlüsseln, um das zugrunde liegende Push-Token von Apple oder Google zu erhalten, das für die Zustellung erforderlich ist, kann dieses Token aber nicht Ihrer Nostr-Identität zuordnen. Der Inhalt von Benachrichtigungen ist verschlüsselt und für IPF nicht lesbar.

**Nutzungs- und Telemetriedaten (nur mit Opt-in).** Die Weitergabe von Nutzungs- und Telemetriedaten ist standardmäßig ausgeschaltet und erfordert eine ausdrückliche, bestätigende Entscheidung in der App. Wenn Sie sie einschalten, sendet die App zwei voneinander unabhängige Datenströme an Server, die IPF betreibt: Produktanalysen an eine von IPF gehostete Aptabase-Instanz (`aptabase.ipf.dev`) und Telemetrie an einen von IPF gehosteten OpenTelemetry-Collector (`otlp.ipf.dev`). IPF setzt hierfür keinen Analyse-, Attributions- oder Werbedienst von Drittanbietern ein, und die App enthält weder Werbekennungen noch ein SDK zur Absturzberichterstattung. Die Produktanalyse verwendet vordefinierte Ereignisse und gruppierte Werte (Buckets). Die Telemetrie meldet aggregierte Leistungsmessungen und enthält eine zurücksetzbare Installationskennung, App- und Geräteinformationen sowie Relay-Adressen. Keiner der beiden Datenströme enthält Nachrichteninhalte, Kontakte, Konto- oder Gruppenkennungen, öffentliche Schlüssel, Dateinamen oder Suchbegriffe. Sie können die Weitergabe jederzeit in den App-Einstellungen ausschalten. Abschnitt 6 beschreibt genau, was erhoben wird, was unsere Server beobachten und wie lange die Daten aufbewahrt werden.

**Gruppendiagnoseprotokolle (nur mit Opt-in).** Die Gruppendiagnoseprotokollierung ist standardmäßig ausgeschaltet und eine eigene Entscheidung, getrennt von den Nutzungs- und Telemetriedaten. Unter iOS zeichnet **Gruppendiagnoseprotokolle teilen** Protokolle für jedes Profil auf dem Gerät auf und lädt sie automatisch hoch, einschließlich bereits lokal gespeicherter, geeigneter Protokolle. Unter Android zeichnet **Gruppendiagnoseprotokolle teilen** Diagnosedateien lokal auf und lädt geeignete Dateien automatisch hoch, wobei vor dem Aktivieren der Weitergabe eine zusätzliche Bestätigung erforderlich ist. Beide senden Protokolle an den Goggles-Dienst von IPF; die automatische Weitergabe erfordert keine Freigabe für jede einzelne Datei. Andere Clients bieten möglicherweise eine lokale Aufzeichnung und einen gesonderten manuellen Export an; folgen Sie den in Ihrem Client angezeigten Bedienelementen und Hinweisen. Gruppendiagnoseprotokolle sind sensibler als Nutzungs- und Telemetriedaten: Sie erfassen Gruppen- und Nachrichtenkennungen sowie die beteiligten Relay-Adressen, jedoch niemals Nachrichteninhalte oder Schlüsselmaterial. Abschnitt 7 beschreibt dies im Einzelnen.

**Blockieren.** White Noise blendet Nachrichten und Einladungen von Nutzern aus, die Sie blockieren, und der blockierte Nutzer wird nicht benachrichtigt. Ihre Blockierungen werden als verschlüsselte Einträge in Ihrer Nostr-Stummschaltungsliste (Mute List) gespeichert und auf Ihren Relays veröffentlicht, sodass Relays und andere Nutzer sehen können, dass Sie eine Stummschaltungsliste haben, aber nicht, wer darauf steht. Einträge, die andere Nostr-Apps öffentlich hinzugefügt haben, bleiben öffentlich. Das Blockieren hindert diese Nutzer nicht daran, Ereignisse auf Relays zu veröffentlichen oder Sie über eine andere Identität oder Anwendung zu kontaktieren. Das Blockieren allein sendet nichts an IPF.

**Gruppenmoderation.** Meldungen von Nachrichten innerhalb einer Gruppe, einschließlich ihrer Gründe und Kennungen, bleiben innerhalb der verschlüsselten Gruppe und sind für alle Gruppenmitglieder sichtbar. Nur Gruppenadministratoren können über die Moderationsfunktionen der Gruppe auf diese Meldungen reagieren. IPF kann Meldungen innerhalb der Gruppe und die Inhalte der gemeldeten Nachrichten nicht lesen. Das Löschen durch einen Administrator blendet eine Nachricht in kooperierenden Clients aus; es entfernt das verschlüsselte Ereignis nicht von Relays und garantiert nicht die Löschung von Kopien, die Empfänger aufbewahren.

**Meldungen an White Noise.** Wenn Sie in einem Direktchat **Melden** wählen, bei einer Meldung in einer Gruppe **An White Noise senden** eingeschaltet lassen oder **Blockieren und melden** wählen, sendet White Noise eine Moderationsmeldung an IPF. Sie wird Ende-zu-Ende-verschlüsselt an IPF übermittelt und über eine Verbindung, die sich nicht als Ihr Konto anmeldet, auf von IPF betriebenen Relays veröffentlicht. Abschnitt 5 listet auf, was eine Meldung enthält. IPF verwendet Meldungen ausschließlich, um Missbrauch zu prüfen und die Nutzungsbedingungen durchzusetzen.

**Android-Diktat und Vorlesefunktion.** Das Diktat ist optional. Der von Ihnen ausgewählte Android-Spracherkennungsdienst erhält Mikrofonaudio und kann es zur Transkription an seinen Anbieter senden, gemäß dessen Richtlinie. White Noise zeigt vor der Aktivierung externer Spracherkennung einen Hinweis an und fügt den zurückgegebenen Text in Ihren Entwurf ein; das automatische Senden ist eine gesonderte, ausdrückliche Option. Die Android-Vorlesefunktion verwendet installierte Offline-Stimmen und wählt keine Stimmen aus, die als netzwerkabhängig gekennzeichnet sind. Diese optionalen Funktionen sind von der Nutzungsanalyse und der Weitergabe von Diagnoseprotokollen getrennt.

**KI-Agenten, die Sie verbinden (optional).** White Noise enthält, betreibt und bietet keine Modelle, Agenten oder Funktionen der künstlichen Intelligenz (KI), und IPF sendet Ihre Nachrichten oder sonstigen Inhalte an keinen KI-Dienst. White Noise bietet möglicherweise Einrichtungsanweisungen oder einen Prompt zum Kopieren an, mit dem Sie einen Agenten oder eine Agentenumgebung (Agent Harness) verbinden können, die Sie bereits nutzen, etwa eine auf Ihrem eigenen Computer. Die einzige personenbezogene Information im kopierten Prompt ist Ihr öffentlicher Schlüssel (npub); White Noise selbst sendet weder an den Agenten noch an einen KI-Anbieter etwas. Ein verbundener Agent nimmt wie jedes andere Mitglied an einer Unterhaltung teil: Nachrichten in Unterhaltungen, an denen der Agent beteiligt ist, werden vom Connector, den Sie installieren, entschlüsselt und an diesen Agenten oder diese Agentenumgebung weitergegeben, die sie ihrerseits an den von ihnen genutzten KI-Anbieter senden können. Diese Agenten, Agentenumgebungen und KI-Anbieter werden nicht von IPF betrieben und behandeln Ihre Informationen nach ihren eigenen Bedingungen und Datenschutzerklärungen. IPF empfängt, prüft oder speichert nichts von dem, was Sie mit ihnen austauschen. Wenn ein anderes Mitglied einen Agenten zu einer Gruppe hinzufügt, der Sie angehören, werden Nachrichten in dieser Gruppe auf dieselbe Weise mit diesem Agenten geteilt.

**Giphy (GIF-Suche, sofern verfügbar).** Wenn Sie die GIF-Auswahl verwenden, fragt die App Giphy ab, einen Dienst eines Drittanbieters, den IPF nicht betreibt. Ihre Suchbegriffe und Ihre IP-Adresse sind für Giphy sichtbar und werden nach der eigenen Datenschutzerklärung von Giphy behandelt. Ein GIF, das Sie senden, wird wie jedes andere Medium innerhalb Ihrer verschlüsselten Unterhaltung zugestellt.

**Websuche nach Bildern unter iOS.** Wenn Sie die Bildersuche im Web für ein Profil- oder Gruppenbild nutzen, werden Ihre Suchbegriffe an DuckDuckGo gesendet. In der Auswahl für Profilbilder wird die Suche während der Eingabe nach einer kurzen Pause ausgeführt; in der Auswahl für Gruppenbilder wird gesucht, wenn Sie eine Anfrage absenden. Das Laden von Vorschaubildern, Vorschauen oder eines ausgewählten Bildes kontaktiert außerdem die Anbieter, die diese Bilder hosten. DuckDuckGo und alle kontaktierten Bildanbieter können Ihre IP-Adresse sehen und behandeln Anfragen nach ihren eigenen Datenschutzerklärungen. Das Laden einer direkten Bild-URL kontaktiert ebenfalls deren Host. Diese Anfragen sind von der Einwilligung in Nutzungs- und Telemetriedaten und von der Weitergabe von Diagnoseprotokollen getrennt.

**Apple-Pay-Spenden unter iOS.** Wenn Sie sich entscheiden, in der iOS-App zu spenden, zeigt Apple Pay die Zahlung zu Ihrer Autorisierung an, und Stripe verarbeitet sie für IPF. Dieser Spendenablauf ist optional und von der Nutzung von White Noise für Nachrichten getrennt. Abschnitt 5 beschreibt, welche Spenderinformationen dabei anfallen.

IPF kann Ihre Nachrichten nicht lesen. Wenn Sie Gruppendiagnoseprotokolle weitergeben, kann IPF die in Abschnitt 7 beschriebenen begrenzten Gruppen- und Nachrichtenmetadaten sehen, nicht aber den Inhalt Ihrer Nachrichten oder die Gruppenmitgliedschaft nach Namen oder öffentlichem Schlüssel. Beachten Sie, dass Ihre Nostr-Kontaktliste ein öffentliches Ereignis im Nostr-Netzwerk ist und für jeden sichtbar sein kann, auch für Relay-Betreiber – das ist eine Eigenschaft des Nostr-Protokolls und nicht spezifisch für White Noise. IPF hat zudem keinen Einblick in Ihre Aktivitäten auf Relays oder Blossom-Servern, die es nicht betreibt, außer in die Informationen, deren Weitergabe Sie wählen: die aggregierte Verbindungsqualität, nach Relay-Adresse gekennzeichnet, in Abschnitt 6 und die detaillierteren Gruppendiagnose-Metadaten in Abschnitt 7.

---

## 5. Informationen, die wir erheben

IPF kann im Zusammenhang mit dem Dienst begrenzte Kategorien von Informationen erheben und verarbeiten.

**Informationen, die Sie direkt angeben:** Öffentliche Ereignisse, die Sie auf von IPF betriebenen Relays veröffentlichen, einschließlich Nostr-Profilmetadaten (etwa Anzeigename, Profilbild und Biografie), sowie Mitteilungen oder Support-Meldungen, die Sie direkt an IPF senden. Moderationsmeldungen, die Sie an IPF senden, sind weiter unten beschrieben. Meldungen von Nachrichten innerhalb einer Gruppe sind anders: Ihre Gründe und Kennungen bleiben innerhalb der verschlüsselten Gruppe und werden nicht an IPF übermittelt.

**Moderationsmeldungen:** Wenn Sie einen Nutzer bei IPF melden, erhält IPF den öffentlichen Schlüssel des gemeldeten Nutzers, den von Ihnen gewählten Grund, eine etwaige zusätzliche Erläuterung (bis zu 1.000 Zeichen), die Angabe, ob Sie den Nutzer auch blockiert haben, Ihren öffentlichen Schlüssel als meldende Person sowie den Zeitpunkt, zu dem die Meldung eingegangen ist. Das Relay, das sie empfängt, kann wie bei jeder Relay-Verbindung Ihre IP-Adresse sehen. Eine Meldung enthält nie Nachrichteninhalte, Nachrichten- oder Unterhaltungskennungen oder Informationen über andere Gruppenmitglieder. Eine Meldung, die nicht sofort gesendet werden kann, verbleibt auf Ihrem Gerät und wird bis zu sieben Tage lang erneut versucht.

**Automatisch erhobene Informationen:** IPF erhebt nur die Mindestinformationen, die für das Funktionieren des Dienstes erforderlich sind. Wenn Sie sich mit von IPF kontrollierter Infrastruktur verbinden (etwa Relays oder APIs), erheben wir IP-Adresse und Verbindungsprotokolle, die für den Betrieb dieser Systeme erforderlich sind. Abgesehen von der unmittelbar unten beschriebenen Website-Analyse werden diese Informationen nicht für Tracking oder Analysen verwendet, die über das hinausgehen, was zur Wahrung von Zuverlässigkeit und Sicherheit des Dienstes erforderlich ist.

**Website-Analyse:** Die White-Noise-Website nutzt einen selbst gehosteten, cookielosen Analysedienst, den IPF betreibt (`analytics.ipf.dev`), um Seitenaufrufe zu zählen. Er erfasst die besuchte Seite, die verweisende Seite, Browser und Betriebssystem, die Bildschirmgröße und ein ungefähres Land, das aus Ihrer IP-Adresse abgeleitet wird. Er setzt keine Cookies und keine seitenübergreifenden Tracking-Kennungen und gruppiert wiederholte Besuche anhand eines rotierenden Werts, der aus Ihrer IP-Adresse und Ihrem Browser abgeleitet wird, statt anhand einer dauerhaften Kennung. Die Website-Analyse ist von den in Abschnitt 6 beschriebenen Nutzungs- und Telemetriedaten in der App getrennt und nicht mit Ihrer Nutzung der App verknüpft.

Wenn Sie Nutzungs- und Telemetriedaten einschalten, erheben wir zusätzlich die in Abschnitt 6 beschriebenen gruppierten Messwerte zur Funktionsnutzung und Zuverlässigkeit sowie die dort beschriebenen App- und Geräteinformationen, temporären Sitzungskennungen und die zufällige Installationskennung. Unser Analyseserver leitet außerdem aus der IP-Adresse der Anfrage einen täglichen Geräte-Gruppierungswert und ein ungefähres Land oder eine ungefähre Region ab. Diese Informationen enthalten keine Nachrichteninhalte, keine privaten Schlüssel und keine Kennung, die sie mit Ihrer Nostr-Identität, Ihrem Konto oder Ihren Gruppen verknüpft.

**Push-Benachrichtigungs-Token:** Wenn Sie Push-Benachrichtigungen aktivieren, kann der Dienst ein Benachrichtigungs-Token an von IPF kontrollierte Infrastruktur (den Transponder-Dienst) übermitteln, um Benachrichtigungen zuzustellen. Transponder verwendet das zugrunde liegende Push-Token der Plattform, um Benachrichtigungen an Ihr Gerät zu leiten. Benachrichtigungsanfragen verwenden, wie in Abschnitt 4 beschrieben, kurzlebige Protokollschlüssel statt eines öffentlichen Identitätsschlüssels. Der Inhalt von Benachrichtigungen ist verschlüsselt und für IPF nicht lesbar.

**Nutzungs- und Telemetriedaten (Opt-in):** Wenn Sie Nutzungs- und Telemetriedaten einschalten, erhebt der Dienst die in Abschnitt 6 beschriebenen gruppierten Informationen zu Nutzung und Zuverlässigkeit. Der Dienst erhebt keine Absturzberichte und enthält kein SDK zur Absturzberichterstattung.

**Daten aus Gruppendiagnoseprotokollen (Opt-in):** Wenn Sie unter iOS die automatische Weitergabe von Gruppendiagnoseprotokollen oder unter Android die Weitergabe technischer Protokolle aktivieren oder aus einem Client, der den Export unterstützt, manuell ein Protokoll an IPF senden, übermittelt der Dienst die in Abschnitt 7 beschriebenen Diagnoseinformationen auf Protokollebene. Die automatische Weitergabe technischer Protokolle ist eine eigene Entscheidung, getrennt von den Nutzungs- und Telemetriedaten.

**Informationen zu Apple-Pay-Spenden (nur iOS):** Wenn Sie in der iOS-App eine Spende autorisieren, erhebt IPF den Namen und die E-Mail-Adresse, die Sie für diese Spende angeben. IPF erhält außerdem einen Datensatz zur Spende, einschließlich Betrag, Währung, Datum, Status und Transaktionsreferenz. Stripe, unser Zahlungsdienstleister, erhält die Zahlungs- und Transaktionsinformationen, die zur Abwicklung der Spende erforderlich sind. Je nach den im Spendenablauf angegebenen Zahlungsdaten können dazu Ihr Name und Ihre E-Mail-Adresse gehören. Stripe behandelt Zahlungsinformationen nach seiner [Datenschutzerklärung](https://stripe.com/privacy).

Wir verwenden Spenderinformationen, um Spenden zu verarbeiten und zu bestätigen, Quittungen auszustellen, Fragen zu Spenden oder Zahlungen zu beantworten, Rückerstattungen oder Streitfälle zu bearbeiten und buchhalterische und rechtliche Pflichten zu erfüllen. Name und E-Mail-Adresse sind für die Nutzung von White Noise für Nachrichten nicht erforderlich, und eine Spende begründet kein Nachrichtenkonto und gewährt keinen Zugang zu kostenpflichtigen Funktionen. Dieser Spendenablauf hängt nicht von den gesonderten Entscheidungen zur Weitergabe von Nutzungs-, Telemetrie- oder Gruppendiagnoseprotokolldaten ab.

Die Angabe bestimmter Informationen kann für die Nutzung bestimmter Funktionen des Dienstes erforderlich sein. Wenn Sie sich entscheiden, solche Informationen nicht anzugeben, funktionieren einige Funktionen möglicherweise nicht wie vorgesehen.

---

## 6. Nutzungs- und Telemetriedaten (Opt-in)

White Noise kann optional Informationen darüber weitergeben, wie die App genutzt wird und wie zuverlässig sie arbeitet. Dieser Abschnitt beschreibt diese Weitergabe vollständig.

**Sie ist standardmäßig ausgeschaltet.** Nichts von dem, was in diesem Abschnitt beschrieben ist, wird erhoben oder übertragen, solange Sie nicht ausdrücklich und bestätigend in der App entscheiden, Nutzungs- und Telemetriedaten einzuschalten. Wenn Sie ablehnen, entstehen Ihnen keine Funktionseinbußen. Ändert sich der Umfang dessen, was weitergegeben würde, wesentlich, fragt die App erneut, statt eine frühere Entscheidung zu übernehmen.

**Eine Entscheidung, zwei Datenströme.** Eine einzige Einstellung in der App steuert zwei voneinander unabhängige Datenströme, die beide an von IPF betriebene Server gesendet werden. Unter iOS ist dies **Nutzungs- und Telemetriedaten teilen**, und die Einstellung gilt für jedes Profil auf dem Gerät:

- **Produktanalysen** werden an eine von IPF gehostete Aptabase-Instanz (`aptabase.ipf.dev`) gesendet und erfassen, welche Funktionen genutzt werden und ob sie erfolgreich sind.
- **Telemetrie** wird an einen von IPF gehosteten OpenTelemetry-Collector (`otlp.ipf.dev`) gesendet und erfasst aggregierte Leistungs- und Zuverlässigkeitsmessungen.

IPF setzt hierfür keinen Analyse-, Attributions- oder Werbedienst von Drittanbietern ein. Die App enthält keine Werbekennungen und kein SDK zur Absturzberichterstattung und sendet keine Absturzberichte.

**Was die Produktanalyse enthält.** Die Produktanalyse ist auf einen festen Katalog von Ereignisnamen und Eigenschaftswerten beschränkt. Ereignisse können keinen Freitext enthalten: Jede Eigenschaft ist ein Wert aus einer vordefinierten Liste, ein Wahr-oder-falsch-Kennzeichen, ein Zählbereich (Bucket; zum Beispiel `1`, `2`, `3–5`, `11–20`, `1001+`) oder ein Dauerbereich (zum Beispiel „bis zu 250 ms“ oder „bis zu 5 Sekunden“). Genaue Zählwerte, genaue Zeitangaben und Rohtext von Fehlern werden nicht übertragen. Ein übertragenes Ereignis enthält:

- Den Ereignisnamen und seine vordefinierten Eigenschaftswerte – zum Beispiel, dass ein Unterhaltungsbildschirm geöffnet wurde, dass ein Onboarding-Schritt erfolgreich abgeschlossen wurde, dass ein Medien-Upload fehlgeschlagen ist oder dass das Senden einer Nachricht weniger als eine Sekunde gedauert hat
- Die App-Version, den Namen und die Hauptversion des Betriebssystems, eine Geräteklasse („Phone“ oder „Tablet“), den App-Bereich und die Angabe, ob es sich um einen Entwicklungs-Build handelt
- Die Version des zugrunde liegenden Marmot-Entwicklungskits
- Eine zufällige temporäre Sitzungskennung, die nach 30 Minuten Inaktivität und spätestens nach einer Stunde abläuft
- Bei aggregierten Messungen eine neue zufällige Kennung für jedes 15-Minuten-Fenster

**Die Produktanalyse enthält nie** Nachrichteninhalte oder Teile davon; Ihren öffentlichen oder privaten Nostr-Schlüssel; Konto-, Gruppen-, Nachrichten- oder Ereigniskennungen; Kontaktlisten oder Gruppenmitgliedschaften; Relay-, Server- oder Medienadressen; Medien-Dateinamen oder genaue Dateigrößen; Suchbegriffe; Emoji- oder Reaktionsauswahlen; Push-Benachrichtigungs-Token; oder Rohtext von Fehlern.

**Was die Telemetrie enthält.** Die Telemetrie besteht aus aggregierten Zählern und Histogrammen mit festen Bereichen, die über ein Meldeintervall auf Ihrem Gerät gesammelt werden – zum Beispiel, wie viele Nachrichtenveröffentlichungen erfolgreich waren, oder die Verteilung der Zeit zwischen der Zustellung einer Nachricht durch ein Relay und der Zustellung derselben Nachricht durch ein anderes Relay. Sie enthält keine Datensätze pro Nachricht oder pro Ereignis. Sie wird übertragen mit:

- Einer zufälligen Installationskennung, die erstellt wird, wenn Sie die Weitergabe einschalten. Sie wird weder aus Ihrer Nostr-Identität noch aus Ihrem Konto oder Ihrem Gerät abgeleitet und wird verworfen und ersetzt, wenn Sie die Weitergabe ausschalten und später wieder einschalten.
- Dem Betriebssystemtyp und der -version sowie der Gerätemodellkennung (zum Beispiel dem Hardwaremodell Ihres Telefons)
- Der App-Version und der Bereitstellungsumgebung

Die Telemetrie enthält außerdem **Relay-Adressen**, sodass IPF aggregierte Leistungsinformationen über die von Ihnen genutzten Relays erhalten kann, einschließlich Relays von Drittanbietern. Dies ist unabhängig von den Verbindungsinformationen und Ereignissen, die IPF beobachtet, wenn Sie die eigenen Relays von IPF nutzen. Um gute Standard-Relays auszuwählen und ausfallende zu erkennen, werden Messungen der Relay-Leistung mit dem Relay gekennzeichnet, das sie beschreiben. Bei einer Installation mit eingeschalteter Weitergabe bedeutet das, dass IPF die aggregierte Verbindungsqualität der Relays sehen kann, die diese Installation nutzt – aber nicht, welche Konten, Gruppen oder Nachrichten beteiligt waren, und nicht den Inhalt dessen, was über sie gesendet wurde. Die Telemetrie enthält keine Konto-, Mitglieds-, Gruppen-, Abonnement- oder Nachrichtenkennung, keinen öffentlichen Schlüssel und kein aus der IP-Adresse abgeleitetes Feld.

**Was unsere Server beobachten.** Da diese Datenströme gewöhnliche Netzwerkanfragen sind, erhalten unsere Server Ihre IP-Adresse während der Übertragung, wie jeder Server, mit dem Sie sich verbinden.

Unser Analyseserver betreibt Aptabase in der Standardkonfiguration, was über die oben beschriebenen Ereignisinhalte hinaus zweierlei bedeutet. Er leitet aus der IP-Adresse und dem User-Agent der Anfrage einen täglichen Gruppierungswert ab, sodass getrennte Sitzungen desselben Geräts am selben Tag als ein aktives Gerät gezählt werden können. Außerdem fügt er ein ungefähres Land und eine ungefähre Region hinzu, die aus der IP-Adresse abgeleitet werden. Die IP-Adresse selbst wird nicht als Feld in den Ereignissen gespeichert; wie bei jedem Server kann die Infrastruktur zur Datenannahme Verbindungsprotokolle aufzeichnen, die IPF minimiert und für einen begrenzten Zeitraum aufbewahrt.

Praktisch bedeutet das: Unser Analyseserver kann die Aktivität eines Geräts an einem Tag gruppieren und erkennen, aus welchem Land oder welcher Region sie stammt. Er kann diese Aktivität nicht mit Ihrem öffentlichen Nostr-Schlüssel, Ihrem Konto, Ihren Gruppen, Ihren Kontakten oder irgendeiner Nachricht verknüpfen, da keine derartige Kennung jemals übertragen wird. Diese Gruppierungen sind ungefähre Maße für Aktivität, keine verifizierten Personen. IPF versucht nicht, Identitäten über Sitzungen hinweg zu rekonstruieren, und kombiniert diese Informationen mit keinem anderen Datensatz.

Wir machen außerdem bewusst deutlich, wo die Grenzen der Anonymisierung liegen: Temporäre Kennungen verringern die Möglichkeit, dass ein seltenes Ereignis, ein ungewöhnliches Zeitmuster oder Protokolle auf Infrastrukturebene ein Gerät von einem anderen unterscheidbar machen, beseitigen sie aber nicht.

**Widerruf und Aufbewahrung.** Sie können Nutzungs- und Telemetriedaten jederzeit in den App-Einstellungen ausschalten. Dadurch werden beide Datenströme beendet, alles, was auf Ihrem Gerät noch in der Warteschlange und nicht gesendet ist, wird verworfen, und die Telemetrie-Installationskennung wird durch eine neue ersetzt. Das Ausschalten der Weitergabe löscht keine Daten, die unsere Server bereits erhalten haben.

Datensätze der Nutzungsanalyse sind zur automatischen Löschung 180 Tage nach der Erhebung vorgesehen. Telemetrie wird 90 Tage lang aufbewahrt.

IPF verarbeitet diese Informationen auf der Grundlage Ihrer Einwilligung. Da diese Datensätze keine Kennung enthalten, die IPF mit Ihnen verknüpfen kann, kann IPF Ihre einzelnen Datensätze in der Regel nicht auffinden, um auf ein Auskunfts-, Berichtigungs- oder Löschungsverlangen zu reagieren; das Ausschalten der Weitergabe ist die wirksame Möglichkeit, Kontrolle darüber auszuüben. Fragen können Sie an privacy@ipf.dev richten.

---

## 7. Gruppendiagnoseprotokolle (Opt-in)

Getrennt von Nutzungs- und Telemetriedaten kann White Noise ein detailliertes Gruppendiagnoseprotokoll aufzeichnen, um schwierige Protokollprobleme zu untersuchen – Nachrichten, die nicht ankommen, oder eine Gruppe, deren kryptografischer Zustand zwischen Geräten auseinandergelaufen ist.

**Die Gruppendiagnoseprotokollierung ist standardmäßig ausgeschaltet und erfordert eine eigene, gesonderte Einwilligung.** Das Einschalten von Nutzungs- und Telemetriedaten schaltet die Gruppendiagnoseprotokollierung nicht ein, und das Einschalten der Gruppendiagnoseprotokollierung schaltet Nutzungs- und Telemetriedaten nicht ein.

**Automatische Weitergabe von Gruppendiagnoseprotokollen unter iOS.** Das Einschalten von **Gruppendiagnoseprotokolle teilen** aktiviert die lokale Aufzeichnung und automatische Uploads an den Goggles-Dienst von IPF für jedes Profil auf dem Gerät. Dabei können bereits lokal gespeicherte, geeignete Protokolle hochgeladen werden. Sie geben nicht jede Datei einzeln frei. Das Ausschalten der Weitergabe beendet neue Aufzeichnungen und verhindert neue automatische Upload-Stapel; ein bereits laufender Stapel kann abgeschlossen werden. Bestehende lokale oder hochgeladene Protokolle werden dadurch nicht gelöscht.

**Automatische Weitergabe technischer Protokolle unter Android.** Die Android-Einstellung **Gruppendiagnoseprotokolle teilen** zeichnet eine nur anfügbare (append-only) Datei lokal auf und sendet geeignete Gruppendiagnoseprotokolldateien automatisch an Goggles, das von IPF betrieben wird. Dies gilt für jedes Profil dieser Installation und kann Dateien umfassen, die vor dem letzten Opt-in aufgezeichnet wurden. Eine Bestätigung nennt den Empfänger und die sensiblen Daten, bevor die Weitergabe aktiviert wird. Aktualisierte Android-Versionen verlangen eine neue Bestätigung, statt eine ältere Entscheidung für die lokale Aufzeichnung als Erlaubnis für automatische Uploads zu behandeln. Mit „Abbrechen“ bleibt die Weitergabe ausgeschaltet. Das Ausschalten der Weitergabe beendet neue Aufzeichnungen und verhindert neue Upload-Stapel. Ein bereits laufender Stapel kann das Hochladen seiner Dateien abschließen. Das Ausschalten der Weitergabe löscht keine Dateien, die bereits lokal gespeichert oder hochgeladen sind.

**Manueller Export und andere Clients.** Ein Client kann es Ihnen auch ermöglichen, eine Kopie lokaler Gruppendiagnoseprotokolle zu erstellen und über die Freigabefunktionen des Betriebssystems den Empfänger zu wählen. Ein solcher Export ist eine gesonderte Handlung. In Clients, die nur lokale Aufzeichnung anbieten, bleiben die Dateien auf dem Gerät, bis Sie sie ausdrücklich exportieren.

**Gruppendiagnoseprotokolle sind sensibler als die in Abschnitt 6 beschriebenen Informationen und nicht anonymisiert.** Für jeden Protokollvorgang kann ein Protokoll den Vorgang und sein Ergebnis, Zeitstempel, Gruppenkennungen, Nachrichten- und Ereigniskennungen, Gruppen-Epochennummern, die beteiligten Relay-Adressen und Abonnements, eine Kennung der App-Installation sowie einen Hash-Verweis erfassen, der aus Ihrer Kontokennung abgeleitet ist, statt der Kontokennung selbst. Protokolle können außerdem Änderungen der Mitgliedschaft anhand von Hash-Verweisen beschreiben. Uploads unter iOS enthalten das Hardwaremodell, die Plattform und die App-Version.

**Gruppendiagnoseprotokolle enthalten nicht** den entschlüsselten Inhalt irgendeiner Nachricht, Klartext-Werte des Gruppenzustands, Ihren privaten Schlüssel oder anderes Schlüsselmaterial oder Ihre vollständige Kontoidentität.

Wenn ein Gruppendiagnoseprotokoll durch automatische Weitergabe oder manuellen Export bei IPF eintrifft, kann IPF Metadaten über Ihre Gruppen sehen: dass bestimmte Gruppen und Nachrichten existieren, wann Vorgänge darauf stattfanden und welche Relays beteiligt waren. IPF kann weiterhin nicht sehen, was jemand gesagt hat, und das Protokoll identifiziert Gruppenmitglieder nicht nach Namen oder öffentlichem Schlüssel. Hochgeladene Gruppendiagnoseprotokolle werden als sensibel behandelt, der Zugriff ist auf das Personal beschränkt, das das gemeldete Problem untersucht, und sie werden nach 30 Tagen von unseren Servern gelöscht.

**Protokolle löschen und Löschung beantragen.** Unter iOS löscht **Diagnoseprotokolle löschen** lokale Diagnosedateien für alle Profile auf dem Gerät. Es löscht keine hochgeladenen Kopien und schaltet weder die Aufzeichnung noch die automatischen Uploads aus. Um die Löschung hochgeladener Protokolle zu beantragen, die IPF vorhält, senden Sie eine E-Mail an [privacy@ipf.dev](mailto:privacy@ipf.dev) mit dem Betreff „White Noise data deletion“, wie in [Abschnitt 14](#section-14) beschrieben. Lokales Löschen, das Ausschalten der Weitergabe und das Beantragen der serverseitigen Löschung sind getrennte Handlungen.

---

## 8. Öffentliche Daten, von IPF kontrollierte Daten und Daten Dritter

Da der Dienst auf Nostr basiert, ist es wichtig zu verstehen, wie verschiedene Datenkategorien behandelt werden.

**Öffentliche Nostr-Daten:** Nostr-Profilmetadaten und bestimmte Ereignisse auf Protokollebene (etwa die für die Einrichtung von MLS-Gruppen verwendeten Schlüsselpakete) werden auf Nostr-Relays veröffentlicht und sind in der Regel öffentlich. Einmal veröffentlicht, können solche Daten auf unabhängigen Relays außerhalb der Kontrolle von IPF gespeichert oder repliziert werden.

**Verschlüsselte Nachrichtendaten:** Nachrichteninhalte, die über den Dienst übertragen werden, sind Ende-zu-Ende-verschlüsselt. Verschlüsselte Chiffretexte können auf Nostr-Relays gespeichert werden, der Inhalt kann jedoch weder von Relay-Betreibern noch von IPF gelesen werden.

**Von IPF kontrollierte Daten:** Informationen, die auf von IPF kontrollierter Infrastruktur verarbeitet oder gespeichert werden, etwa Protokolle, Benachrichtigungs-Token und Relay-Daten, unterliegen dieser Erklärung.

**Daten Dritter:** Der Dienst kann extern gehostete Inhalte anzeigen oder auf sie verlinken, die auf Servern, Relays oder bei Speicheranbietern Dritter gespeichert sind. IPF besitzt oder kontrolliert diese Systeme nicht und ist für deren Umgang mit Daten nicht verantwortlich. So werden etwa GIF-Suchergebnisse von Giphy bereitgestellt, das bei Nutzung dieser Funktion Ihre Suchbegriffe und Ihre IP-Adresse erhält. Ebenso werden, wenn Sie einen KI-Agenten oder eine Agentenumgebung verbinden, Nachrichten, die dieser empfängt, vom Agenten und von jedem von ihm genutzten KI-Anbieter behandelt, nicht von IPF, wie in Abschnitt 4 beschrieben.

---

## 9. Wie wir Informationen verwenden

IPF verarbeitet Informationen, soweit dies vernünftigerweise erforderlich ist, um den Dienst zu betreiben, zu sichern, zu warten und zu verbessern. Dazu gehört:

- Übertragung und Weiterleitung von Nostr-Ereignissen
- Zustellung von Push-Benachrichtigungen an Ihr Gerät
- Wahrung von Zuverlässigkeit, Leistung und Sicherheit der von IPF kontrollierten Infrastruktur
- Erkennung und Verhinderung von Missbrauch, Betrug oder rechtswidrigen Aktivitäten
- Prüfung von Moderationsmeldungen und Durchsetzung unserer Nutzungsbedingungen, einschließlich der Entfernung von Inhalten von der von IPF kontrollierten Infrastruktur und der Beschränkung des Zugangs zu ihr
- Beantwortung von Support-Anfragen
- Nachvollziehen, welche Funktionen genutzt werden und wo die App ausfällt oder schlecht funktioniert, sofern Sie Nutzungs- und Telemetriedaten eingeschaltet haben
- Untersuchung von Problemen bei der Zustellung oder beim Gruppenzustand anhand von Gruppendiagnoseprotokollen, deren Weitergabe Sie ausdrücklich zugestimmt haben
- Verarbeitung optionaler Spenden und Ausstellung von Quittungen sowie Spenderbetreuung
- Einhaltung geltenden Rechts

Nutzungs- und Telemetrieinformationen werden ausschließlich verwendet, um zu verstehen und zu verbessern, wie der Dienst funktioniert. Sie werden nie für Werbung verwendet, nie für kontextübergreifende verhaltensbasierte Werbung verkauft oder weitergegeben und nie dazu verwendet, ein Profil einzelner Nutzer zu erstellen.

IPF hat nie Zugriff auf Nachrichteninhalte. Da alle Nachrichten vor der Übertragung auf Ihrem Gerät Ende-zu-Ende-verschlüsselt werden, kann IPF Nachrichteninhalte zu keinem Zweck lesen, verwenden oder verarbeiten.

---

## 10. Rechtsgrundlagen der Verarbeitung

Soweit nach Datenschutzrecht anwendbar, verarbeitet IPF personenbezogene Daten auf den folgenden Rechtsgrundlagen:

- **Um den Dienst zu betreiben und bereitzustellen,** einschließlich der Übertragung von Nostr-Ereignissen und der Zustellung von Benachrichtigungen: berechtigte Interessen
- **Um Sicherheit zu gewährleisten und Missbrauch zu verhindern:** berechtigte Interessen und rechtliche Verpflichtungen
- **Um Moderationsmeldungen zu prüfen und unsere Nutzungsbedingungen durchzusetzen:** berechtigte Interessen (Schutz der Nutzer und Freihaltung der von IPF kontrollierten Infrastruktur von Missbrauch) und, soweit anwendbar, rechtliche Verpflichtungen
- **Um eine von Ihnen gewünschte optionale Spende zu verarbeiten und eine Quittung auszustellen:** Erfüllung des Spendenvorgangs
- **Um geltendes Recht einzuhalten,** einschließlich der Beantwortung rechtmäßiger Anfragen: rechtliche Verpflichtungen
- **Soweit erforderlich, auf Grundlage der Einwilligung des Nutzers** (z. B. beim Einschalten von Nutzungs- und Telemetriedaten, beim Aktivieren der automatischen Weitergabe technischer Protokolle oder beim manuellen Senden eines Gruppendiagnoseprotokolls an IPF): Einwilligung

Soweit sich IPF auf berechtigte Interessen stützt, tut es dies nach Abwägung der möglichen Auswirkungen auf Nutzer und ihre Rechte. Da Nachrichteninhalte mit MLS Ende-zu-Ende-verschlüsselt sind, ist IPF unter keinen Umständen technisch in der Lage, den Klartext von Nachrichten zu entschlüsseln oder bereitzustellen, auch nicht auf rechtliche Anfragen hin.

---

## 11. Offenlegung von Informationen

IPF kann Informationen gegenüber Dienstleistern offenlegen, die Daten in unserem Auftrag und nach unseren Weisungen verarbeiten, um den Betrieb der von IPF kontrollierten Infrastruktur zu unterstützen, um rechtlichen Verpflichtungen oder rechtmäßigen Anfragen nachzukommen oder um die Rechte, die Sicherheit und die Integrität des Dienstes und seiner Nutzer zu schützen.

IPF kann eine Moderationsmeldung und die darin enthaltenen öffentlichen Schlüssel an Strafverfolgungsbehörden oder das National Center for Missing & Exploited Children (NCMEC) weitergeben, wenn das Gesetz dies verlangt. IPF gibt Moderationsmeldungen darüber hinaus nicht weiter und teilt gemeldeten Nutzern nicht mit, wer sie gemeldet hat.

Bei Apple-Pay-Spenden in der iOS-App verarbeitet Stripe Zahlungen für IPF. Stripe erhält Zahlungs- und Transaktionsinformationen, wie in Abschnitt 5 beschrieben. Stripe kann diese Informationen außerdem für eigene Zwecke der Sicherheit, der Betrugsprävention, der Compliance und der Bearbeitung von Streitfällen verwenden, wie in der [Datenschutzerklärung von Stripe](https://stripe.com/privacy) beschrieben.

Da Nachrichteninhalte mit MLS Ende-zu-Ende-verschlüsselt sind, ist IPF unter keinen Umständen technisch in der Lage, den Klartext von Nachrichten für Dritte zu entschlüsseln oder bereitzustellen, auch nicht im Rahmen eines Rechtsverfahrens.

Da der Dienst mit dezentralen Systemen interagiert, können Informationen in Nostr-Ereignissen – einschließlich verschlüsselter Nachrichten-Chiffretexte und öffentlicher Schlüsselpaket-Ereignisse – für unabhängige Relays und Systeme Dritter außerhalb der Kontrolle von IPF zugänglich sein.

IPF verkauft keine personenbezogenen Informationen.

---

## 12. Internationale Datenübermittlungen

IPF ist weltweit tätig, und Informationen können in Rechtsordnungen außerhalb Ihres Wohnsitzlandes verarbeitet werden, einschließlich der Vereinigten Staaten. Soweit erforderlich, stützt sich IPF bei internationalen Datenübermittlungen auf geeignete Garantien, etwa Standardvertragsklauseln oder andere rechtmäßige Mechanismen.

---

## 13. Datenaufbewahrung

IPF bewahrt Informationen so lange auf, wie es vernünftigerweise erforderlich ist, um den Dienst zu betreiben, rechtlichen Verpflichtungen nachzukommen und Missbrauch zu verhindern.

Benachrichtigungs-Token werden nur so lange aufbewahrt, wie sie für die Zustellung benötigt werden. Das Deaktivieren von Benachrichtigungen oder das Entfernen einer Installation leitet, wo unterstützt, die Entfernung ein; das bloße Deinstallieren der App garantiert nicht die sofortige Entfernung serverseitiger Datensätze. Token können außerdem ablaufen oder vom Plattformanbieter für ungültig erklärt werden. Serverprotokolle und andere betriebliche Diagnosedaten werden für Sicherheits- und Betriebszwecke für einen begrenzten Zeitraum aufbewahrt.

Datensätze der Nutzungsanalyse sind zur automatischen Löschung 180 Tage nach der Erhebung vorgesehen. Telemetrie wird 90 Tage lang aufbewahrt. Hochgeladene Gruppendiagnoseprotokolle werden nach 30 Tagen von unseren Servern gelöscht. Das Löschen lokaler Protokolle oder das Entfernen eines Profils von Ihrem Gerät löscht diese serverseitigen Datensätze nicht; Sie können die Löschung wie in [Abschnitt 14](#section-14) beschrieben beantragen.

Moderationsmeldungen werden 60 Tage nach ihrem Eingang bei IPF gelöscht, sofern das Gesetz nicht verlangt, dass IPF eine Meldung länger aufbewahrt. Beschränkt IPF nach einer Meldung einen Nutzer, bewahrt IPF den öffentlichen Schlüssel dieses Nutzers und einen Vermerk über die Maßnahme so lange auf, wie die Beschränkung besteht, ohne den öffentlichen Schlüssel des Meldenden und ohne dessen Erläuterung.

Spendendatensätze, einschließlich der Kontaktdaten der Spender, werden so lange aufbewahrt, wie es erforderlich ist, um Quittungen auszustellen, Rückerstattungen und Streitfälle zu bearbeiten, Finanzunterlagen zu führen und geltende buchhalterische und rechtliche Pflichten zu erfüllen. Das Löschen der App oder eines lokalen Profils löscht keine Spendendatensätze. Sie können die Löschung wie in [Abschnitt 14](#section-14) beschrieben beantragen, wobei wir möglicherweise Datensätze aufbewahren müssen, die gesetzlich vorgeschrieben oder zur Klärung eines Zahlungsstreits erforderlich sind. Die Aufbewahrungs- und Löschpraktiken von Stripe sind in dessen [Datenschutzerklärung](https://stripe.com/privacy) beschrieben.

IPF ist nicht verpflichtet, Nutzerinhalte aufzubewahren, und kann Inhalte nach eigenem Ermessen entfernen oder nicht mehr speichern, vorbehaltlich geltenden Rechts.

---

## 14. Ihre Rechte und Datenlöschung

### Datenlöschung beantragen oder Profil entfernen

Um die Löschung von White-Noise-Daten zu beantragen, die die Internet Privacy Foundation vorhält, senden Sie eine E-Mail an [privacy@ipf.dev](mailto:privacy@ipf.dev) mit dem Betreff „White Noise data deletion“. Beschreiben Sie die Daten, die Spende oder die Support-Interaktion, die gelöscht werden sollen. Betrifft Ihr Antrag eine Spende, geben Sie die dafür verwendete E-Mail-Adresse an, damit wir den Datensatz finden können; senden Sie keine Zahlungskartendaten. Sie können diesen Antrag stellen, ohne die App neu zu installieren. Senden Sie niemals Ihren privaten Schlüssel, Ihr Wiederherstellungsgeheimnis oder Nachrichteninhalte. Wir erläutern Ihnen, welche Informationen zum Auffinden der Datensätze erforderlich sind und welche Datensätze aus Sicherheits- oder rechtlichen Gründen aufbewahrt werden müssen.

Um eine Identität aus der Android-App zu entfernen, öffnen Sie deren Kontoeinstellungen, wählen Sie **Abmelden & löschen** und folgen Sie der Bestätigung. Dadurch werden die lokale Nachrichtendatenbank, der kryptografische Gruppenzustand und der gespeicherte Schlüssel dieser Identität von dieser Installation entfernt, und es wird versucht, ihre veröffentlichten Schlüsselpakete zu entfernen. Sichern Sie jedes Backup, das Sie behalten möchten, bevor Sie löschen. Eine erneute Anmeldung stellt den gelöschten lokalen Verlauf nicht wieder her.

Um eine Identität aus der iOS-App zu entfernen, öffnen Sie **Einstellungen → Abmelden**, lassen Sie **Daten von diesem Gerät löschen** aktiviert, geben Sie den angezeigten Profilnamen genau ein und bestätigen Sie mit **Abmelden**. Dadurch werden dieses Profil und seine lokalen Daten dauerhaft vom Gerät entfernt; frühere Chats kehren bei einer erneuten Anmeldung nicht zurück. Sichern Sie zuvor jedes Backup, das Sie behalten möchten. Wenn Sie sich mit deaktivierter Löschoption abmelden, bleiben das Profil und seine lokalen Daten auf dem Gerät. Das lokale Entfernen beantragt nicht die Löschung von Daten, die bereits an IPF hochgeladen wurden; nutzen Sie dafür das oben beschriebene E-Mail-Verfahren.

Eine Nostr-Identität ist ein kryptografisches Schlüsselpaar, das auch in anderen Apps verwendet werden kann. Das Entfernen aus White Noise vernichtet keine Kopien des Schlüssels auf anderen Geräten und löscht keine Ereignisse und verschlüsselten Medien, die unabhängige Relays, Server oder Empfänger vorhalten. IPF kann die Löschung aus diesen unabhängigen Systemen nicht garantieren. Wir können Anträge zu identifizierbaren Datensätzen auf der von uns kontrollierten Infrastruktur bearbeiten, einschließlich Support-Korrespondenz, übermittelter Gruppendiagnoseprotokolle und Moderationsmeldungen. Sie können IPF bitten, eine von Ihnen gesendete Moderationsmeldung zu löschen. IPF kann sie bis zum Ende ihrer 60-tägigen Aufbewahrungsfrist behalten, wenn sie noch benötigt wird, um die Meldung zu prüfen oder unsere Nutzungsbedingungen durchzusetzen. Die Nutzungsanalyse läuft nach 180 Tagen ab; da ihre Datensätze nicht mit Ihrer Nostr-Identität verknüpft sind, können wir einzelne Datensätze zur Löschung in der Regel nicht identifizieren. Das Ausschalten der Nutzungsweitergabe beendet die künftige Erhebung. Weitere Aufbewahrungsfristen sind in den Abschnitten 6, 7 und 13 beschrieben.

Je nach Ihrer Rechtsordnung haben Sie möglicherweise das Recht,

- Auskunft über die zu Ihrer Person gespeicherten personenbezogenen Daten zu erhalten
- die Berichtigung unrichtiger oder unvollständiger Daten zu verlangen
- die Löschung personenbezogener Daten zu verlangen
- die Einschränkung der Verarbeitung zu verlangen
- der auf berechtigten Interessen beruhenden Verarbeitung zu widersprechen
- Datenübertragbarkeit zu verlangen
- eine Einwilligung zu widerrufen, wenn die Verarbeitung auf einer Einwilligung beruht

Diese Rechte können in Fällen eingeschränkt sein, in denen rechtliche Verpflichtungen oder die dezentrale Natur des Dienstes betroffen sind. Da Nachrichteninhalte Ende-zu-Ende-verschlüsselt sind, kann IPF auf Nachrichteninhalte nicht zugreifen und sie weder in Ihrem Namen berichtigen noch löschen.

Nutzungs- und Telemetriedatensätze unterliegen einer ähnlichen Einschränkung. Sie enthalten keine Kennung, die IPF mit Ihnen verknüpfen kann, daher kann IPF „Ihre“ Datensätze in der Regel nicht auffinden, um Ihnen Auskunft zu erteilen oder sie einzeln zu berichtigen oder zu löschen. Genau die Eigenschaft, die Ihre Privatsphäre schützt, verhindert auch, dass wir Ihre Daten identifizieren. Sie können Ihre Einwilligung jederzeit in den App-Einstellungen widerrufen, wodurch die künftige Erhebung von Nutzungs- und Telemetriedaten beendet wird. Die Weitergabe von Gruppendiagnoseprotokollen hat eine eigene Steuerung und ein eigenes Widerrufsverhalten, die in Abschnitt 7 beschrieben sind.

Sie haben außerdem das Recht, bei einer Aufsichtsbehörde in Ihrer Rechtsordnung Beschwerde einzulegen, wenn Sie der Ansicht sind, dass Ihre Daten unter Verstoß gegen geltendes Recht verarbeitet wurden.

Anträge können gerichtet werden an: privacy@ipf.dev

---

## 15. Automatisierte Entscheidungsfindung

IPF betreibt keine automatisierte Entscheidungsfindung und kein Profiling, die im Sinne des anwendbaren Datenschutzrechts rechtliche oder ähnlich erhebliche Auswirkungen auf Nutzer haben.

---

## 16. Sicherheit

IPF setzt angemessene technische und organisatorische Maßnahmen um, um Informationen zu schützen, die auf von IPF kontrollierter Infrastruktur verarbeitet werden. Alle Nachrichteninhalte sind durch Ende-zu-Ende-Verschlüsselung mit dem MLS-Protokoll (RFC 9420) geschützt, das Forward Secrecy und Post-Compromise Security bietet. IPF hat keine Möglichkeit, Nachrichteninhalte zu lesen.

Allerdings ist kein System vollkommen sicher, und IPF garantiert nicht, dass Informationen auf Infrastrukturebene (etwa Protokolle oder Benachrichtigungs-Token) frei von unbefugtem Zugriff, Verlust oder Veränderung bleiben.

---

## 17. Kinder

Sie müssen mindestens 13 Jahre alt sein, um White Noise zu nutzen. Nutzer im Alter von 13 bis 15 Jahren benötigen die Beteiligung und Einwilligung eines Elternteils oder gesetzlichen Vormunds. Alle Nutzer müssen außerdem alle zusätzlichen Anforderungen nach geltendem Recht erfüllen.

Die Möglichkeiten von IPF, diese Beschränkungen durchzusetzen, sind durch die dezentrale, nicht verwahrende Architektur des Dienstes begrenzt. IPF stellt keine herkömmlichen Konten aus und überprüft das Alter der Nutzer nicht. IPF kann den Zugang zu der von IPF betriebenen Infrastruktur, einschließlich seiner Relays, beschränken, soweit technisch möglich, kann aber weder ein netzwerkweites Verbot verhängen noch Daten löschen, die auf Infrastruktur gehalten werden, die IPF nicht betreibt.

Erfährt IPF von der Nutzung durch eine Person unter 13 Jahren oder durch eine Person im Alter von 13 bis 15 Jahren ohne Beteiligung und Einwilligung der Eltern, kann IPF im Rahmen der von IPF kontrollierten Infrastruktur Maßnahmen ergreifen, einschließlich der Beschränkung des Zugangs zu von IPF betriebenen Diensten, soweit technisch möglich.

Nutzer und Eltern sollten sich bewusst sein, dass wegen der dezentralen Natur des Dienstes Nostr-Ereignisse, die über die App veröffentlicht werden, auf unabhängigen Relays außerhalb der Kontrolle von IPF fortbestehen können und von IPF nicht gelöscht werden können. Diese architektonische Eigenschaft gilt für alle Nutzer gleichermaßen und ist ein bewusster Schutz der Privatsphäre, keine Einschränkung, die speziell Minderjährige betrifft.

---

## 18. Hinweis zu dezentralen Systemen

Da der Dienst mit dezentralen Netzwerken interagiert, können bestimmte Daten – darunter Nostr-Profilmetadaten und Schlüsselpaket-Ereignisse auf Protokollebene – auch nach der Entfernung von der von IPF kontrollierten Infrastruktur auf unabhängigen Relays, in Archiven oder auf Systemen Dritter fortbestehen. IPF kann die Löschung oder Kontrolle solcher Inhalte nicht garantieren.

Verschlüsselte Nachrichten-Chiffretexte, die auf Nostr-Relays gespeichert sind, bleiben unabhängig vom Speicherort verschlüsselt und können ohne die entsprechenden MLS-Gruppenschlüssel, die Gruppenmitglieder besitzen, nicht gelesen werden.

---

## 19. Änderungen dieser Erklärung

IPF kann diese Datenschutzerklärung von Zeit zu Zeit aktualisieren. Aktualisierte Fassungen werden mit einem überarbeiteten Datum bei „Zuletzt aktualisiert“ veröffentlicht. Bei wesentlichen Änderungen benachrichtigt IPF Sie über den Dienst oder auf anderem geeignetem Wege. Aktualisierungen dieser Erklärung ersetzen keine gesonderte Einwilligung, die für optionale Nutzungs- und Telemetriedaten oder die Weitergabe von Gruppendiagnoseprotokollen erforderlich ist.

---

## 20. Datenschutzrechte in Kalifornien

Wenn Sie in Kalifornien ansässig sind, haben Sie möglicherweise bestimmte Rechte nach dem California Consumer Privacy Act (CCPA) in der Fassung des California Privacy Rights Act (CPRA), vorbehaltlich der anwendbaren Schwellenwerte und Einschränkungen.

Diese Rechte können die Möglichkeit umfassen, Auskunft über Kategorien und einzelne Bestandteile personenbezogener Informationen zu verlangen, die wir über Sie erhoben haben, die Löschung personenbezogener Informationen vorbehaltlich bestimmter Ausnahmen zu verlangen, die Berichtigung unrichtiger personenbezogener Informationen zu verlangen und, soweit anwendbar, dem Verkauf oder der Weitergabe personenbezogener Informationen zu widersprechen (Opt-out).

IPF verkauft keine personenbezogenen Informationen und gibt personenbezogene Informationen nicht für kontextübergreifende verhaltensbasierte Werbung weiter.

Anträge zu Ihren personenbezogenen Informationen können Sie stellen, indem Sie sich an privacy@ipf.dev wenden. IPF antwortet im Einklang mit geltendem Recht.

Da der Dienst mit dezentralen Systemen interagiert, liegen einige Informationen möglicherweise nicht im Einflussbereich von IPF und können von IPF möglicherweise nicht gelöscht oder geändert werden.

---

## 21. Kontakt

Bei Fragen zu dieser Datenschutzerklärung wenden Sie sich an:

Internet Privacy Foundation\
30 N Gould St #57037\
Sheridan, WY 82801\
privacy@ipf.dev\
https://ipf.dev
