FROM node:alpine

WORKDIR /apps/frontend

COPY ./frontend .

RUN npm install

CMD ["npm", "run", "deploy"]