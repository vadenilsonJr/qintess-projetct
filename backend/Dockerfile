FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN yarn install && apk add --no-cache bash netcat-openbsd

COPY . .

EXPOSE 3000

CMD ["yarn", "start"]
