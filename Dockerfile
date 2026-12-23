FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY server.js ./
EXPOSE 3080
ENV PORT=3080
CMD ["node", "server.js"]
