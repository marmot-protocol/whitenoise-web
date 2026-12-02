# Marmot-Protokoll

## Erste Schritte

White Noise nutzt Marmot für Ende-zu-Ende-verschlüsseltes Gruppen-Messaging. Clients identifizieren Konten mit öffentlichen Nostr-Schlüsseln, verwalten die Gruppenverschlüsselung mit Messaging Layer Security (MLS) und liefern Nachrichten derzeit über Nostr-Relays aus.

Die Spezifikation legt die Formate, Validierungsregeln und das Verhalten fest, denen Clients folgen müssen.

[Die vollständige Spezifikation auf GitHub lesen](https://github.com/marmot-protocol/marmot/blob/master/README.md)

## Identität

Marmot verwendet öffentliche Nostr-Schlüssel, um Konten zu identifizieren. Eine Gruppe erfasst außerdem die teilnehmenden Geräte, die für ihre MLS-Mitgliedschaft eigene Schlüssel haben.

Durch diese Unterscheidung kann das Protokoll ein Gerät einem Konto zuordnen und zugleich seine Rolle in einer bestimmten Gruppe validieren. Clients prüfen, ob das Konto den Mitgliedschaftsschlüssel des Geräts autorisiert hat.

[Identitätsspezifikation auf GitHub](https://github.com/marmot-protocol/marmot/blob/master/foundation/identity.md)

## Gruppen und Verschlüsselung

Messaging Layer Security (MLS) verwaltet den Verschlüsselungszustand der Gruppe. Beitreten, Verlassen und Senden von Nachrichten folgen vereinbarten Regeln, damit Mitglieder Änderungen einheitlich verarbeiten können.

Marmot definiert die Schritte rund um MLS: eine Gruppe erstellen, Mitglieder einladen, eingehende Nachrichten verarbeiten und Änderungen der Mitgliedschaft anwenden. Diese Regeln helfen verschiedenen Clients, sich über den Zustand der Gruppe zu einigen, selbst wenn Aktualisierungen in anderer Reihenfolge eintreffen.

[Gruppenabläufe und Verschlüsselung auf GitHub](https://github.com/marmot-protocol/marmot/blob/master/protocol-core/README.md)

## Nachrichtenzustellung

Clients verwenden derzeit Nostr-Relays, um verschlüsselte Nachrichten zu transportieren. Marmot verlangt, dass der Transport die Zustellung über mehrere Endpunkte unterstützt, statt von einem einzelnen Server abzuhängen.

Die Zustellungsschicht legt fest, wo Clients Nachrichten veröffentlichen und wie Empfänger sie abrufen. Sie transportiert die verschlüsselten Daten; Gruppenmitgliedschaft und Verschlüsselung übernimmt das Protokoll darüber. Diese Trennung der Zuständigkeiten erlaubt es, weitere Transporte zu definieren, ohne die Kontoidentitäten zu ändern.

[Spezifikationen zum Nachrichtentransport auf GitHub](https://github.com/marmot-protocol/marmot/blob/master/transports/README.md)
