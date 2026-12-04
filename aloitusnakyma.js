const nakyma = document.getElementById("nakyma");

export function naytaAloitusNakyma() {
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
}