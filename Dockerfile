# Kehitykseen tarkoitettu Dockerfile

# Käytä kevyttä Alpine-pohjaista Node.js-kuvaa
FROM node:20-alpine

# Aseta työhakemisto säiliön sisällä
WORKDIR /app

# Kopioi riippuvuustiedostot
COPY package*.json ./

# Asenna riippuvuudet
RUN npm install

# Paljasta portti, jota Next.js käyttää
EXPOSE 3000

# Oletuskomento, joka käynnistää kehityspalvelimen
CMD ["npm", "run", "dev:debug"]