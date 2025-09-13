# Use a lighter version of Node
FROM node:18-alpine as builder

WORKDIR /usr/src/app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the extension
RUN npm run build

# This image is just for building, the output will be in the 'dist' folder.
# In a CI/CD pipeline, you would copy the 'dist' folder from this container.
# For local development, you typically build on your host machine.
FROM scratch
COPY --from=builder /usr/src/app/dist /dist
