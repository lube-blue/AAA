# Base image
FROM node:18

# Working directory
WORKDIR /usr/src/app

# Copy package.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all files
COPY . .

# Expose port 80
EXPOSE 80

# Run the app
CMD [ "node", "server.js" ]

