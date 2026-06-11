FROM node:20-slim AS base
WORKDIR /app

COPY package*.json ./
RUN npm ci

RUN npm install -g @angular/cli

FROM base AS dev
COPY . .

EXPOSE 4200

ENV NG_CLI_ANALYTICS=false

CMD ["npm", "start", "--", "--host=0.0.0.0"]
