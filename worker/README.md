# Worker

This directory contains the source code for the EchoTest Playwright test runner worker.

## Features

- Dequeues test run jobs from Redis.
- Executes tests using Playwright.
- Captures screenshots and videos.
- Uploads artifacts to S3-compatible storage.
- Reports run status back to the backend API.

## Development

1. Install dependencies: `npm install`
2. Run the worker: `npm run start`
