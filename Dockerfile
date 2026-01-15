FROM node:18

WORKDIR /app
COPY . .

RUN cd frontend && npm install
RUN cd Backend && npm install
RUN npm install -g concurrently

EXPOSE 3000 6001

CMD concurrently "cd Backend && node index.js" "cd frontend && npm start"
