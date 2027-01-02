# The game in a container, for a platform such as Coolify: docs/exploitation.md, « Avec une plateforme à conteneurs (Coolify) ».
FROM node:22.24.0-slim AS build
WORKDIR /jeu
COPY package.json package-lock.json ./
# A platform may hand its NODE_ENV=production to the build: vite must come all the same.
RUN npm ci --include=dev
# All that .dockerignore lets through but the tiles, which the page is built without: 350 MB fewer to keep and to send.
COPY tsconfig.json ./
COPY commun commun
COPY serveur serveur
COPY moteur moteur
COPY traductions traductions
COPY referentiel/*.* referentiel/
COPY referentiel/lignes referentiel/lignes
COPY referentiel/villages referentiel/villages
RUN npm run build

# What outils/deployer.mjs sends, with the production dependencies alone: the driver of PostgreSQL. .dockerignore keeps the tests out,
# and serveur/scenarios/ stays in the first stage: the page is built with one, the server refuses them in production.
FROM node:22.24.0-slim
WORKDIR /jeu
# The tiles first, and tied to no other layer: they are sent again only when one of them changes.
COPY --link referentiel/carreaux referentiel/carreaux
COPY --link referentiel/lointain referentiel/lointain
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY commun commun
COPY serveur/*.ts serveur/
# A new folder of referentiel/ is to be named here, and above if the page is built with it.
COPY referentiel/*.* referentiel/
COPY referentiel/lignes referentiel/lignes
COPY --from=build /jeu/moteur/dist moteur/dist

# The server writes no file: all that it keeps is in PostgreSQL. The code belongs to root, so it cannot change it.
USER node

# HYPERBZZ_DATABASE_URL, HYPERBZZ_PEPPER, HYPERBZZ_FRONT and HYPERBZZ_ADMIN come from the platform, never from here.
ENV NODE_ENV=production HYPERBZZ_HOST=0.0.0.0 HYPERBZZ_PORT=8787
# The commit of the image, which GET /api/version gives: the release waits for it (.github/scripts/coolify-deploy.sh).
ARG HYPERBZZ_COMMIT=""
ENV HYPERBZZ_COMMIT=$HYPERBZZ_COMMIT
EXPOSE 8787
# The page, without a word to the database: the server listens only once it has it, and stops when it loses it.
HEALTHCHECK --interval=15s --timeout=5s --start-period=30s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + process.env.HYPERBZZ_PORT).then(r => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
# The server has no handler for SIGTERM, and the first process of a container ignores a signal that it does not handle: each stop would
# wait for the platform's delay. Killed at any moment, the database stays sound: PostgreSQL undoes a transaction whose client has gone.
# The answer on its way is lost, though: a hive may have been written whose number nobody received.
STOPSIGNAL SIGKILL
CMD ["node", "/jeu/serveur/main.ts"]
