import * as aloitusnakyma from "./aloitusnakyma.js";
import * as pelimekaniikat from "./pelimekaniikat.js";
import * as pelinakyma from "./pelinakyma.js";

function naytaAloitus() {
    aloitusnakyma.naytaAloitusNakyma(aloitaPeli, naytaOhjeet);
}

function naytaOhjeet() {
    aloitusnakyma.naytaOhjeNakyma(naytaAloitus);
}

function aloitaPeli() {
    pelimekaniikat.aloitaMekaniikat();
    pelinakyma.aloitaNakyma();
}
naytaAloitus();
/* DEBUG */
//pelimekaniikat.aloitaMekaniikat();
//pelinakyma.aloitaNakyma();