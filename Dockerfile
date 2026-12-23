FROM node:24

WORKDIR /app

COPY index.html .
COPY package.json .
COPY server.js .

RUN npm install 

EXPOSE 3000

CMD [ "node", "server.js" ]
