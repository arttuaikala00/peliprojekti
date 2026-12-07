const nakyma = document.getElementById("nakyma");

export function naytaAloitusNakyma(aloitaPeli, naytaOhjeet) {
    nakyma.innerHTML = `
        <section id="aloitusnakyma">

            <h1>KULTAPELI</h1>

            <p>Kerää kaikki kultakimpaleet!</p>

            <button id="aloita-nappi">
                Aloita peli
            </button>

            <button id="ohjeet-nappi">
                Ohjeet
            </button>

        </section>
    `;
        const aloitaNappi = document.getElementById("aloita-nappi");
    aloitaNappi.addEventListener("click", aloitaPeli);

    const ohjeetNappi = document.getElementById("ohjeet-nappi");
    ohjeetNappi.addEventListener("click", naytaOhjeet);
}

export function naytaOhjeNakyma(naytaAloitus) {
    nakyma.innerHTML = `
        <header id="yla-palkki">
            <button id="peli-takaisin-nappi">
            ⇦
            </button>

            <h1 id="pelin-nimi">Kultapeli</h1>
        </header>
        
        <section id="ohjenakyma">
            <h1>PELIN OHJEET</h1>

            <div class="ohjeet-sisalto">
                <h2>PELIN TAVOITE</h2>
                <p>
                Kultapeli on kahden pelaajan peli, jossa tavoitteena on kerätä kaikki viisi kultaa omaan pankkiin.
                Pelin voittaa se, joka onnistuu keräämään kaikki kullat ensimmäisenä.
                </p>
                <h2>PELIN SISÄLTÖ</h2>
                <p>
                Kummankin pelaajan pakassa on:</p>
                <ul>
                <li>5 kultakorttia</li>
                <li>4 hiilikorttia</li>
                <li>4 sorakorttia</li>
                <li>4 hiekkakorttia</li>
                </ul>
            </div>
            <button id="takaisin-nappi">Takaisin</button>
        </section>
    `;

    const takaisinNappi = document.getElementById("takaisin-nappi");

    takaisinNappi.addEventListener("click", naytaAloitus);
    }
