FROM node:18-alpine

# Create app directory and set permissions
RUN mkdir -p /home/node/app/node_modules && chown -R node:node /home/node/app

WORKDIR /home/node/app

# Copy package.json and package-lock.json
COPY package*.json ./

# ✅ Run npm install as root
RUN npm install

# Copy rest of the app and give ownership to 'node'
COPY --chown=node:node . .

# Switch to non-root user for running the app
USER node

EXPOSE 3000

CMD ["node", "app.js"]
