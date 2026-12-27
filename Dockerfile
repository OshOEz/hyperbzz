# The game in a container, for a platform such as Coolify: docs/exploitation.md, « Avec une plateforme à conteneurs (Coolify) ».
FROM node:22.24.0-slim AS build
WORKDIR /jeu
COPY package.json package-lock.json ./
# A platform may hand its NODE_ENV=production to the build: vite must come all the same.
RUN npm ci --include=dev
COPY . .
RUN npm run build

# What outils/deployer.mjs sends, and nothing from node_modules: the server has no dependency. .dockerignore keeps the tests out,
# and serveur/scenarios/ stays in the first stage: the page is built with one, the server refuses them in production.
FROM node:22.24.0-slim
WORKDIR /jeu
COPY package.json ./
COPY commun commun
COPY serveur/*.ts serveur/
COPY referentiel referentiel
COPY --from=build /jeu/moteur/dist moteur/dist

# The database, its daily copies and the one before each migration. The rest belongs to root: the server cannot change its own code.
RUN install -d -o node -g node -m 700 /donnees
VOLUME /donnees
WORKDIR /donnees
USER node

# HYPERBZZ_PEPPER, HYPERBZZ_FRONT and HYPERBZZ_ADMIN come from the platform, never from here.
ENV NODE_ENV=production HYPERBZZ_DB=/donnees/hyperbzz.sqlite HYPERBZZ_HOST=0.0.0.0 HYPERBZZ_PORT=8787
# The commit of the image, which GET /api/version gives: the release waits for it (.github/scripts/coolify-deploy.sh).
ARG HYPERBZZ_COMMIT=""
ENV HYPERBZZ_COMMIT=$HYPERBZZ_COMMIT
EXPOSE 8787
HEALTHCHECK --interval=15s --timeout=5s --start-period=30s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + process.env.HYPERBZZ_PORT).then(r => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
# The server has no handler for SIGTERM, and the first process of a container ignores a signal that it does not handle: each stop would
# wait for the platform's delay. Killed at any moment, the database stays sound: SQLite writes each transaction whole, or not at all. The
# answer on its way is lost, though: a hive may have been written whose number nobody received.
STOPSIGNAL SIGKILL
CMD ["node", "/jeu/serveur/main.ts"]
