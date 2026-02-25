FROM node:20-slim

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 4200

CMD ["npm", "run", "start:docker", "--", "--host", "0.0.0.0", "--poll", "2000"]
