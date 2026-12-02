# Client-Kompatibilität

Zwei Marmot-Clients können zusammenarbeiten, wenn sie Identitäten, Einladungen und Gruppenänderungen auf die gleiche Weise verarbeiten. Die Spezifikation legt diese Regeln fest, und Bibliotheken setzen sie um. Jede Version einer Bibliothek oder App deckt möglicherweise einen anderen Teil der Spezifikation ab.

## Bevor du Kompatibilität angibst

1. Notiere die genauen Versionen oder Commits von Spezifikation, Bibliothek und App, die du testest.
2. Prüfe die Identität. Konten verwenden öffentliche Nostr-Schlüssel, und jeder Client muss prüfen, ob das Konto den MLS-Mitgliedschaftsschlüssel jedes Geräts autorisiert hat.
3. Prüfe die Einladungen. Veröffentliche von jedem Client aus Schlüsselmaterial, sende eine Einladung und nimm eine an.
4. Prüfe die Gruppenänderungen. Füge Mitglieder hinzu und entferne sie, und verarbeite Aktualisierungen, die in falscher Reihenfolge eintreffen.
5. Prüfe die Zustellung über mehr als ein Relay. Der Marmot-Transport darf nicht von einem einzelnen Server abhängen.
6. Sende von jeder Seite eine harmlose Testnachricht. Beurteile jeden Schritt danach, was der Empfänger sieht, nicht nach dem lokalen Sendestatus.

## Erwartetes Ergebnis

Am Ende hast du eine schriftliche Übersicht, welche Abläufe zwischen welchen Versionen funktioniert haben. Gib Kompatibilität nur für diese Abläufe und Versionen an.

## Bekannte Grenzen

- Die Unterstützung für verknüpfte Geräte ist noch in Entwicklung. Dieselbe Identität auf einem anderen Gerät zu importieren, synchronisiert weder den Verlauf noch den Verschlüsselungszustand.

## Eskalation

Wenn zwei Clients sich über den Gruppenzustand uneinig sind, speichere die Versionen und Fehlermeldungen beider Clients. Melde das Problem dann bei der Spezifikation oder der Bibliothek und beschreibe die Schritte, mit denen es sich reproduzieren lässt.
