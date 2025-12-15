/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",

  // Lisätään tämä rivi hiljentämään Turbopackin ja Webpackin välinen varoitus.
  // Tämä kertoo Next.js:lle, että olemme tietoisia tilanteesta.
  turbopack: {},

  webpack: (config) => {
    // Ota "polling" käyttöön Docker-ympäristöissä tiedostomuutosten havaitsemiseksi
    config.watchOptions = {
      poll: 1000, // Tarkista muutokset sekunnin välein
      aggregateTimeout: 300, // Odottaa 300ms muutoksen jälkeen ennen uudelleenrakentamista
    };
    return config;
  },
};

export default nextConfig;
