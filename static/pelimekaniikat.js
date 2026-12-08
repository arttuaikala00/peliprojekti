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
    const huonotKortit = ["hiili", "sora", "hiekka"];
    var pelaaja = nostaNappi.closest(".pelaaja-puoli").id === "pelaaja1";
    var alkPerPakka = pelaaja ? [...pelaaja1Pakka] : [...pelaaja2Pakka];

      // --- Näppäimistöohjaus ---
document.addEventListener('keydown', (event) => {
    // Estetään nuolinäppäimiä vierittämästä sivua
    if (['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
    }

    // Tarkistetaan, onko juuri tämän pelaajan vuoro 
    if (vuorossa !== pelaaja) return;

    // Pelaaja 1: A = nosta, D = jää
    if (pelaaja) {
      if (event.key.toLowerCase() === 'a') {
        nostaNappi.click();
      } else if (event.key.toLowerCase() === 'd') {
        jaaNappi.click();
      }
    } 
    // Pelaaja 2: Vasen nuoli = nosta, Oikea nuoli = jää
    else {
      if (event.key === 'ArrowLeft') {
        nostaNappi.click();
      } else if (event.key === 'ArrowRight') {
        jaaNappi.click();
      }
    }
  });

    nostaNappi.addEventListener("click", () => {
        var omaPakka = pelaaja ? pelaaja1Pakka : pelaaja2Pakka;

        var nostettuKortti = omaPakka[Math.floor(Math.random() * omaPakka.length)];

        pelinakyma.toimintaNakyma(nostettuKortti);
        
        if (huonotKortit.includes(nostettuKortti) && kasi.includes(nostettuKortti)) {
            /* Pelaaja nosti toisen huonon kortin */
            console.log("Nostit toisen huonon kortin!");
            
            kasi = [];
            if (pelaaja) {
                pelaaja1Pakka = [...alkPerPakka];
            } else {
                pelaaja2Pakka = [...alkPerPakka];
            }

            pelinakyma.tulostaPakka(pelaaja);
            pelinakyma.tulostaKasi();
            vuorossa = !pelaaja;
            pelinakyma.vuoroNakyma(!pelaaja);
        } else  {
            /* Pelaaja nosti kullan tai ensimmäisen huonon kortin */
            kasi.push(nostettuKortti);
            omaPakka.splice(omaPakka.indexOf(nostettuKortti), 1);

            pelinakyma.tulostaKasi();
            pelinakyma.tulostaPakka(pelaaja);

            // Tarkistetaan, onko kädessä yhtään huonoa korttia
            const onkoHuonojaKortteja = kasi.some(kortti => huonotKortit.includes(kortti));
            jaaNappi.disabled = !onkoHuonojaKortteja;

        } if (!omaPakka.includes("kulta")) {
            let voittaja;
        
            if (pelaaja) {
                 voittaja = "Pelaaja 1";
            } else {
                voittaja = "Pelaaja 2";
            } 
                pelinakyma.lopetusNakyma(voittaja);
        }
    })

    jaaNappi.addEventListener("click", () => {
        var omaPankki = pelaaja ? pelaaja1Pankki : pelaaja2Pankki;
        var kaverinPakka = pelaaja ? pelaaja2Pakka : pelaaja1Pakka;

        /* Lisää kullat omaan pankkiin ja huonot kaverin pakkaan */
        omaPankki.push(...kasi.filter(kortti => kortti === "kulta"));
        kaverinPakka.push(...kasi.filter(kortti => kortti !== "kulta"));
        kasi = [];

        pelinakyma.tulostaKasi();
        pelinakyma.tulostaPakka(!pelaaja);
        pelinakyma.tulostaPankki(pelaaja);
        vuorossa = !pelaaja;
        pelinakyma.vuoroNakyma(!pelaaja);

            /* Tarkistetaan, onko kädessä yhtään huonoa korttia */
        const huonotKortit = kasi.filter(kortti => kortti !== "kulta");

        /* Jos huonoja kortteja ei ole yhtään, deaktivoidaan Jää-nappi */
        if (huonotKortit.length === 0) {
            jaaNappi.disabled = true;
       }
    })

    if (typeof nostettuKortti === "undefined") {
        pelinakyma.toimintaNakyma(null);
        return;
    }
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