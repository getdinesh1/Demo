# Use the official Playwright image which comes with browsers pre-installed
FROM mcr.microsoft.com/playwright:v1.28.1-focal

# Set the working directory in the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application's source code
COPY . .

# By default, the Playwright image runs as 'pwuser'.
# If you need to install global packages or change permissions, you might need to switch to root.
# USER root
# RUN ...
# USER pwuser

# Command to run the worker
CMD [ "npm", "start" ]
