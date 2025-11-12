FROM node:18.10.0

WORKDIR /app

COPY ../. /app

RUN npm install
RUN yarn install

EXPOSE 5173

CMD ["yarn", "dev"]
