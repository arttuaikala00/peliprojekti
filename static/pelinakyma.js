import * as pelimekaniikat from "./pelimekaniikat.js";

const nakyma = document.getElementById("nakyma");

export function aloitaNakyma() {
    nakyma.innerHTML = `
        <header id="yla-palkki">
            <button id="peli-takaisin-nappi">
            ⇦
            </button>

            <h1 id="pelin-nimi">Kultapeli</h1>
            <div id="tallennus-napit">
                <button id="tallenna-nappi">Tallenna peli</button>
                <button id="lataa-nappi">Lataa peli</button>
            </div>
        </header>

        <div class="peli-nakyma">
            <div class="pelaaja-puoli" id="pelaaja1">
                <div class="pakka"></div>

                <div class="pankki"></div>
                
                <div class="toiminnot"></div>
            </div>

            <div class="pelaaja-puoli" id="pelaaja2">
                <div class="pakka"></div>

                <div class="pankki"></div>
                
                <div class="toiminnot"></div>
            </div>
        </div>
    `;

    tulostaPakka(true);
    tulostaPakka(false);
    tulostaPankki(true);
    tulostaPankki(false);
    vuoroNakyma(pelimekaniikat.vuorossa);
    tulostaKasi();
    pelimekaniikat.takaisinNappi();
    document.getElementById("tallenna-nappi").addEventListener("click", tallennaPeli);
    document.getElementById("lataa-nappi").addEventListener("click", lataaPeli);
}

export function tulostaPakka(pelaaja) {
    var pelaajaPakka = pelaaja ? pelimekaniikat.pelaaja1Pakka : pelimekaniikat.pelaaja2Pakka;
    var pakka = pelaaja ? document.querySelector("#pelaaja1 .pakka") : document.querySelector("#pelaaja2 .pakka");

    pakka.innerHTML = "";

    pelaajaPakka.forEach(kivi => {
        switch(kivi) {
            case "kulta":
                pakka.innerHTML += `<div class="kortti kulta-kortti">`;
                break;
            case "hiili":
                pakka.innerHTML += `<div class="kortti hiili-kortti">`;
                break;
            case "sora":
                pakka.innerHTML += `<div class="kortti sora-kortti">`;
                break;
            case "hiekka":
                pakka.innerHTML += `<div class="kortti hiekka-kortti">`;
                break;
        }
    });
}

export function vuoroNakyma(pelaaja) {
    const pelaaja1Toiminnot = document.querySelector("#pelaaja1 .toiminnot");
    const pelaaja2Toiminnot = document.querySelector("#pelaaja2 .toiminnot");

    const omaVuoro = `
        <div class="toiminnot-nakyma"></div>
        <div class="kasi"></div>

        <div class="napit">
            <button id="nosta-nappi">Etsi</button>
            <button id="jaa-nappi">Jää</button>
        </div>
    `;

    var pelaajaVuoro = pelaaja ? "1" : "2";
   // setTimeout(() => {
        const toisenVuoro = `
        <div class="toiminnot-otsikko"><h4>Pelaaja ${pelaajaVuoro} vuoro</h4></div>
    `;

    pelaaja1Toiminnot.innerHTML = pelaaja ? omaVuoro : toisenVuoro;
    pelaaja2Toiminnot.innerHTML = pelaaja ? toisenVuoro : omaVuoro;

    pelimekaniikat.vuoroMekaniikat();
   // }, 1500);

}

export function tulostaPankki(pelaaja) {
    var pelaajaPankki = pelaaja ? pelimekaniikat.pelaaja1Pankki : pelimekaniikat.pelaaja2Pankki;
    var pankki = pelaaja ? document.querySelector("#pelaaja1 .pankki") : document.querySelector("#pelaaja2 .pankki");

    pankki.innerHTML = "";

    pelaajaPankki.forEach(kulta => {
        pankki.innerHTML += `<div class="kortti kulta-kortti"></div>`;
    });
}

export function tulostaKasi() {
    var pelaajaKasi = pelimekaniikat.kasi;
    var kasi = document.querySelector(".kasi");

    kasi.innerHTML = "";

    pelaajaKasi.forEach(kortti => {
        switch(kortti) {
            case "kulta":
                kasi.innerHTML += `<div class="kortti kulta-kortti">`;
                break;
            case "hiili":
                kasi.innerHTML += `<div class="kortti hiili-kortti">`;
                break;
            case "sora":
                kasi.innerHTML += `<div class="kortti sora-kortti">`;
                break;
            case "hiekka":
                kasi.innerHTML += `<div class="kortti hiekka-kortti">`;
                break;
        }
    });
}

export function lopetusNakyma(voittaja) {
    let lopetusDialogi = document.createElement("dialog");
    lopetusDialogi.id = "lopetus-dialogi";
            
        lopetusDialogi.innerHTML = `
            <p>Peli päättyi!</p>

            <p>${voittaja} voitti!</p>

            <button id="aloitusnakyma-nappi">
                Aloitusnäkymä
            </button>

            <button id="uusi-peli-nappi">
                Uusi peli
            </button>
        `;

        document.body.appendChild(lopetusDialogi);

        lopetusDialogi.addEventListener("keydown", (evt) => {
            if (evt.key === "Escape") {
                evt.preventDefault();
            }
        });

        lopetusDialogi.showModal();
        pelimekaniikat.lopetusMekaniikat();
}

export function toimintaNakyma(kortti) {
    const toimintaTulostus = document.querySelector(".toiminnot-nakyma");
    
    if (!kortti) {
        toimintaTulostus.innerHTML = `
            <h4 class="toiminnot-otsikko">Etsi kultakimpaleet</h4>
        `;
    } else {
        var tulostettavaMuoto;
        switch (kortti) {
            case "kulta":
                tulostettavaMuoto = "kultakimpaleen";
                break;
            case "hiili":
                tulostettavaMuoto = "hiiltä";
                break;
            case "sora":
                tulostettavaMuoto = "soraa";
                break;
            case "hiekka":
                tulostettavaMuoto = "hiekkaa";
                break;
        }

        toimintaTulostus.innerHTML = `
            <h4 class="toiminnot-otsikko">Nostit ${tulostettavaMuoto}</h4>
        `;
    }
}

async function tallennaPeli() {
    const pelitila = pelimekaniikat.haePelinTila();

    try {
        const vastaus = await fetch("/api/tallennus", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(pelitila)
        });

        const tulos = await vastaus.json();

        if (!vastaus.ok) {
            throw new Error(tulos.virhe);
        }
        
        alert("Peli tallennettu");
    
    } catch (virhe) {
        alert("Pelin tallentaminen epäonnistui");
        console.error(virhe);
    }
}

async function lataaPeli() {
    try {
        const vastaus = await fetch("/lataus")
        const pelitila = await vastaus.json();

        if (!vastaus.ok) {
            throw new Error(pelitila.virhe);
        }
        pelimekaniikat.asetaPelinTila(pelitila);
        aloitaNakyma();
        alert("Peli ladattu");

    } catch (virhe) {
        alert("Pelin lataaminen epäonnistui" + virhe.message);
        console.error(virhe);
    }
}