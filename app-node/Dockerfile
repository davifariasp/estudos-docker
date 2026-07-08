FROM node:26-alpine3.23
RUN mkdir /app
WORKDIR /app
COPY server.js .
ARG PORTA
ENV PORTA=${PORTA:-3000}
EXPOSE ${PORTA}
CMD ["node", "server.js"]