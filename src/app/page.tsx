// app/page.tsx

/**
 * Tämä on sovelluksen aloitussivu.
 * Voit aloittaa projektisi muokkaamalla tätä tiedostoa.
 *
 * Esimerkiksi:
 * - Rakenna markkinointisivu
 * - Lisää linkkejä sovelluksen tärkeisiin osioihin
 * - Näytä kirjautumislomake
 */
export default function HomePage() {
  return (
    <main className="container">
      <div className="card">
        <h1 className="title">Tervetuloa uuteen projektiisi!13</h1>

        <p className="subtitle">
          Projekti on luotu onnistuneesti. Aloita muokkaamalla tiedosto4a:{" "}
          <code>app/page.tsx</code>
        </p>

        <div className="grid">
          <a
            href="https://github.com/your-org/your-repo" // TODO: Vaihda oikea URL
            className="grid-item"
            target="_blank"
            rel="noopener noreferrer"
          >
            <h2>Dokumentaatio &rarr;</h2>
            <p>Tutustu projektin dokumentaatioon ja ohjeisiin.</p>
          </a>

          <a
            href="https://nextjs.org/docs"
            className="grid-item"
            target="_blank"
            rel="noopener noreferrer"
          >
            <h2>Next.js &rarr;</h2>
            <p>Löydä syvällistä tietoa Next.js-ominaisuuksista ja API:sta.</p>
          </a>
        </div>
      </div>
    </main>
  );
}
