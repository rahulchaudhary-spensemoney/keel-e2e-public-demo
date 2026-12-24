FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY server.js ./
RUN node -e "throw new Error('DELIBERATE_BROKEN_BUILD_TEST')"
EXPOSE 3080
ENV PORT=3080
CMD ["node", "server.js"]
