# Rakentamisen pikaopas

Tämä pikaopas antaa sinulle kiinnitetyn kopion Marmot Development Kitistä (MDK) ja ajaa yhden pienen paikallisen testiryhmän. Se vahvistaa, että toolchainisi pystyy rakentamaan ja testaamaan osan moottorista, ennen kuin aloitat asiakasohjelman parissa.

## Edellytykset

- git
- Rust 1.97.1, eli kiinnitetyn commitin toolchain-tiedostossa määritetty versio

## Vaiheet

1. Kloonaa MDK ja siirry määritettyyn commitiin:

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
git checkout d20329e9ac6337294a9b4414a55f97bc76b6581d
```

2. Aja rajatut tallennustestit:

```sh
cargo test --locked -p cgka-engine --lib message_processor::store::tests
```

Valitsin `--locked` käskee Cargoa käyttämään versionhallintaan tallennetun lukitustiedoston riippuvuusversioita.

## Odotettu tulos

Tässä commitissa komento ajoi 3 testiä, eikä yksikään epäonnistunut. Tulos kattaa pienen ryhmän moottorin tallennustestejä eikä muuta. Se ei todenna koko testisarjaa, verkkotoimitusta tai mitään laitetta.

## Jos se epäonnistuu

1. Aja `git rev-parse HEAD` ja tarkista, että se tulostaa yllä näytetyn commitin koko tunnisteen.
2. Aja `rustc --version` ja vertaa tulosta versioon 1.97.1.
3. Tallenna komennon koko tuloste muokkaamatta.
4. Avaa issue MDK-repositoriossa. Liitä mukaan commit, Rust-versiosi, käyttöjärjestelmäsi ja tuloste. Osallistu-sivulla luetellaan, mitä on poistettava ennen julkaisemista.

## Seuraavat vaiheet

Aloita sovellusta varten kirjastosta `marmot-app`. Kielisidokset ovat kirjastossa `marmot-uniffi`. Lue asiakasohjelman tehtävistä Rakenna-sivulta ja seuraa sitten opasta Rakenna kahden hengen keskustelu lähettääksesi ensimmäisen salatun viestin.
