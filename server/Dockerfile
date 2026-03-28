FROM node:alpine AS node-builder

WORKDIR /backend

COPY package*.json .
RUN npm install

COPY tsconfig.json .
COPY src/ src/
RUN npx tsup
RUN echo "Rebuild trigger 3"
FROM registry.heroiclabs.com/heroiclabs/nakama:3.22.0

COPY --from=node-builder /backend/build/ /nakama/data/modules/build/
COPY local.yml /nakama/data/
