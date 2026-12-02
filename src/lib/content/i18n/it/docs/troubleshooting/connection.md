# Connessione

**Risultato:** White Noise raggiunge di nuovo i relay, così i messaggi possono partire e arrivare.

La maggior parte dei problemi di connessione deriva dalla rete del dispositivo, da una VPN o un proxy, oppure da un relay irraggiungibile. I passaggi qui sotto controllano ciascuno di questi casi. La cifratura protegge i tuoi messaggi su qualsiasi rete, ma gli operatori dei relay possono comunque vedere i dettagli della connessione, come il tuo indirizzo IP.

## Diagnosi

1. Controlla che il dispositivo abbia accesso a internet provando un'altra app.
2. Cambia rete, ad esempio dal Wi-Fi ai dati mobili, per vedere se una rete blocca i relay.
3. Se usi una VPN o un proxy, fai una prova con la VPN o il proxy attivi e una con la VPN o il proxy disattivati, se puoi farlo in sicurezza. Alcune VPN bloccano le connessioni ai relay, e alcune reti funzionano solo tramite una VPN.
4. Controlla le [impostazioni dei relay](/docs/settings/relays) se gli inviti non funzionano. Le modifiche a **Dove pubblico** e **Dove ricevo** aiutano le persone a raggiungerti, mentre le conversazioni esistenti mantengono i loro relay attuali. Cambiare solo l'elenco del tuo account non reindirizza un gruppo esistente.
5. Gestire un tuo relay Nostr compatibile ti dà il controllo di quel server. Le copie conservate su altri relay restano fuori dal tuo controllo.
6. Per un agente, assicurati che il computer su cui gira il connettore abbia accesso alla rete e che il connettore sia in esecuzione.

## Risultato atteso

Quando la connessione si ristabilisce, controlla i messaggi in sospeso e riprova quelli contrassegnati come non riusciti. Conferma la consegna con il destinatario; vedi [Problemi di consegna](/docs/troubleshooting/delivery).

## Escalation

Segnala la versione, la piattaforma, il tipo di rete, se era attiva una VPN e i relay coinvolti. Gli indirizzi dei relay possono rivelare informazioni su di te, quindi condividili solo dove ti senti a tuo agio.
