import * as pelinakyma from "./pelinakyma.js";
import * as peli from "./peli.js";

export let pelaaja1Pakka;
export let pelaaja2Pakka;
export let pelaaja1Pankki = [];
export let pelaaja2Pankki = [];
export let kasi = [];
export let vuorossa = true;

export function aloitaMekaniikat() {
    const aloitusPakka = [
        ...Array(5).fill("kulta"),
        ...Array(4).fill("hiili"),
        ...Array(4).fill("sora"),
        ...Array(4).fill("hiekka")
    ];

    pelaaja1Pakka = [...aloitusPakka];
    pelaaja2Pakka = [...aloitusPakka];
}

export function vuoroMekaniikat() {
  const nostaNappi = document.getElementById("nosta-nappi");
  const jaaNappi = document.getElementById("jaa-nappi");
  const ilmoitus = document.getElementById("ilmoitus");
  const huonotKortit = ["hiili", "sora", "hiekka"];
  const VUORONVAIHTO_VIIVE_MS = 1500;

  let alkPerPakka = null;
  let vuoroVaihtumassa = false;
  jaaNappi.disabled = true;

  function naytaIlmoitus(teksti) {
    if (!ilmoitus) return;
    ilmoitus.textContent = teksti;
  }

  function vaihdaVuoro(seuraavaPelaaja) {
    vuoroVaihtumassa = true;
    nostaNappi.disabled = true;
    jaaNappi.disabled = true;

    setTimeout(() => {
      vuorossa = seuraavaPelaaja;
      pelinakyma.vuoroNakyma(vuorossa);
      naytaIlmoitus("");
      nostaNappi.disabled = false;
      vuoroVaihtumassa = false;
    }, VUORONVAIHTO_VIIVE_MS);
  }

  nostaNappi.addEventListener("click", () => {
    if (vuoroVaihtumassa) return;

    const pelaaja = vuorossa;
    const omaPakka = pelaaja ? pelaaja1Pakka : pelaaja2Pakka;

    if (alkPerPakka === null) {
      alkPerPakka = [...omaPakka];
    }

    if (omaPakka.length === 0) {
      pelinakyma.toimintaNakyma(null);
      return;
    }

    const indeksi = Math.floor(Math.random() * omaPakka.length);
    const nostettuKortti = omaPakka[indeksi];
    pelinakyma.toimintaNakyma(nostettuKortti);

    if (huonotKortit.includes(nostettuKortti) && kasi.includes(nostettuKortti)) {
      console.log(`Nostit toisen samanlaisen huonon kortin (${nostettuKortti}). Vuoro vaihtuu.`);
      kasi = [];
      if (pelaaja) {
        pelaaja1Pakka = [...alkPerPakka];
      } else {
        pelaaja2Pakka = [...alkPerPakka];
      }
      alkPerPakka = null;

      naytaIlmoitus(`Toinen ${nostettuKortti}! Vuoro vaihtuu.`);
      pelinakyma.tulostaPakka(pelaaja);
      pelinakyma.tulostaKasi();
      vaihdaVuoro(!pelaaja);
      return;
    }

    naytaIlmoitus("");
    kasi.push(nostettuKortti);
    omaPakka.splice(indeksi, 1);

    pelinakyma.tulostaKasi();
    pelinakyma.tulostaPakka(pelaaja);

    const onkoHuonojaKortteja = kasi.some((kortti) => huonotKortit.includes(kortti));
    jaaNappi.disabled = kasi.length === 0 || !onkoHuonojaKortteja;

    if (!omaPakka.includes("kulta")) {
      const voittaja = pelaaja ? "Pelaaja 1" : "Pelaaja 2";
      nostaNappi.disabled = true;
      jaaNappi.disabled = true;
      pelinakyma.lopetusNakyma(voittaja);
    }
  });

  jaaNappi.addEventListener("click", () => {
    if (vuoroVaihtumassa || kasi.length === 0) return;

    const pelaaja = vuorossa;
    const omaPankki = pelaaja ? pelaaja1Pankki : pelaaja2Pankki;
    const kaverinPakka = pelaaja ? pelaaja2Pakka : pelaaja1Pakka;

    omaPankki.push(...kasi.filter((kortti) => kortti === "kulta"));
    kaverinPakka.push(...kasi.filter((kortti) => kortti !== "kulta"));
    kasi = [];
    alkPerPakka = null;

    pelinakyma.tulostaKasi();
    pelinakyma.tulostaPakka(!pelaaja);
    pelinakyma.tulostaPankki(pelaaja);
    vaihdaVuoro(!pelaaja);
  });
}



export function lopetusMekaniikat() {
    const uusiPeliNappi = document.getElementById("uusi-peli-nappi");
    const aloitusNakymaNappi = document.getElementById("aloitusnakyma-nappi");

    function nollaaPeli() {
        pelaaja1Pankki = [];
        pelaaja2Pankki = [];
        kasi = [];
        document.querySelector("#lopetus-dialogi").remove();
    }

    uusiPeliNappi.addEventListener("click", () => {
        nollaaPeli();

        aloitaMekaniikat();
        pelinakyma.aloitaNakyma();
    });

    aloitusNakymaNappi.addEventListener("click", () => {
        nollaaPeli();
        
        peli.naytaAloitus();
        });
}


export function takaisinNappi() {
    document.getElementById("peli-takaisin-nappi").addEventListener("click", () => {
            pelaaja1Pankki = [];
            pelaaja2Pankki = [];
            kasi = [];
            
            peli.naytaAloitus();
            });
}

export function haePelinTila() {
    return {
        pelaaja1Pakka: pelaaja1Pakka,
        pelaaja2Pakka: pelaaja2Pakka,
        pelaaja1Pankki: pelaaja1Pankki,
        pelaaja2Pankki: pelaaja2Pankki,
        kasi: kasi,
        vuorossa: vuorossa
    };
}

export function asetaPelinTila(pelintila) {
    pelaaja1Pakka = pelintila.pelaaja1Pakka;
    pelaaja2Pakka = pelintila.pelaaja2Pakka;
    pelaaja1Pankki = pelintila.pelaaja1Pankki;
    pelaaja2Pankki = pelintila.pelaaja2Pankki;
    kasi = pelintila.kasi;
    vuorossa = pelintila.vuorossa;
}