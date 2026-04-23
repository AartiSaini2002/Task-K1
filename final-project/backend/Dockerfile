FROM node:24-alpine

WORKDIR /app

# Install build tools for pg module
RUN apk add --no-cache python3 make g++

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
