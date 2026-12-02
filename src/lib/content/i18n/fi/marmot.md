# Marmot-protokolla

## Aloitus

White Noise käyttää Marmotia päästä päähän salattuun ryhmäviestintään. Asiakasohjelmat tunnistavat tilit Nostr-julkisilla avaimilla, hallitsevat ryhmän salausta Messaging Layer Securityllä (MLS) ja toimittavat viestit tällä hetkellä Nostr-releiden kautta.

Määrittely kuvaa muodot, tarkistussäännöt ja toimintatavat, joita asiakasohjelmien on noudatettava.

[Lue koko määrittely GitHubissa](https://github.com/marmot-protocol/marmot/blob/master/README.md)

## Identiteetti

Marmot käyttää Nostr-julkisia avaimia tilien tunnistamiseen. Ryhmä pitää kirjaa myös siihen osallistuvista laitteista, joilla on erilliset avaimet MLS-jäsenyyttä varten.

Tämä erottelu antaa protokollan liittää laitteen tiliin ja vahvistaa samalla sen roolin tietyssä ryhmässä. Asiakasohjelmat tarkistavat, että tili on valtuuttanut laitteen jäsenyysavaimen.

[Identiteettimäärittely GitHubissa](https://github.com/marmot-protocol/marmot/blob/master/foundation/identity.md)

## Ryhmät ja salaus

Messaging Layer Security (MLS) hallitsee ryhmän salaustilaa. Liittyminen, poistuminen ja viestien lähettäminen noudattavat yhteisiä sääntöjä, jotta jäsenet voivat käsitellä muutokset yhdenmukaisesti.

Marmot määrittelee MLS:n ympärillä olevat vaiheet: ryhmän luomisen, jäsenten kutsumisen, saapuvien viestien käsittelyn ja jäsenyysmuutosten toteuttamisen. Nämä säännöt auttavat eri asiakasohjelmia pääsemään yhteisymmärrykseen ryhmän tilasta, vaikka päivitykset saapuisivat eri järjestyksessä.

[Ryhmätoiminnot ja salaus GitHubissa](https://github.com/marmot-protocol/marmot/blob/master/protocol-core/README.md)

## Viestien toimitus

Asiakasohjelmat käyttävät tällä hetkellä Nostr-releitä salattujen viestien kuljettamiseen. Marmot edellyttää, että kuljetus tukee toimitusta useiden päätepisteiden kautta sen sijaan, että se riippuisi yhdestä palvelimesta.

Toimituskerros määrittelee, minne asiakasohjelmat julkaisevat viestit ja miten vastaanottajat noutavat ne. Se kuljettaa salattua dataa; ryhmäjäsenyyden ja salauksen hoitaa sen yläpuolella oleva protokolla. Näiden vastuiden erillään pitäminen mahdollistaa muiden kuljetustapojen määrittelemisen muuttamatta tilien identiteettejä.

[Viestikuljetuksen määrittelyt GitHubissa](https://github.com/marmot-protocol/marmot/blob/master/transports/README.md)
