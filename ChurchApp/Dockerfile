FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci --legacy-peer-deps || npm install --legacy-peer-deps

COPY App.js ./
COPY app.json ./
COPY babel.config.js ./
COPY assets ./assets
COPY src ./src

RUN npx expo export --platform web --output-dir dist

FROM nginx:alpine

COPY frontend-nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

