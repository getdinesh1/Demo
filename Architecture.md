# EchoTest Architecture

This document provides a high-level overview of the EchoTest system architecture.

## Components

The system is composed of several key components that work together to provide the end-to-end testing solution:

1.  **Chrome Extension (Recorder)**: A browser extension that runs in the user's Chrome browser. It records user interactions (clicks, typing, etc.) and converts them into a JSON representation of the test case.

2.  **Frontend (Dashboard)**: A single-page application (SPA) built with React. It serves as the user's primary interface for managing projects, creating and editing tests, initiating test runs, and viewing results.

3.  **Backend (API)**: A Node.js application (built with NestJS) that exposes a RESTful API. It handles business logic, data persistence, user authentication, and communication with other backend components.

4.  **Worker (Runner)**: A dedicated, containerized service responsible for executing tests. It picks up jobs from a queue, translates the test's JSON representation into Playwright commands, runs the test in a headless browser, and captures artifacts like screenshots and videos.

5.  **PostgreSQL Database**: The primary data store for the application. It holds information about users, organizations, projects, tests, and test run metadata.

6.  **Redis (Queue)**: A Redis instance used as a message broker (with BullMQ) to manage the queue of test execution jobs. This decouples the API from the workers and allows for scalable, asynchronous job processing.

7.  **S3-Compatible Storage**: An object storage service (like AWS S3, MinIO, etc.) used for storing large binary artifacts generated during test runs, such as screenshots, videos, and logs.

## System Diagram

The following diagram illustrates the high-level interaction between the components:

```mermaid
graph TD
    subgraph "User's Browser"
        A[Chrome Extension]
    end

    subgraph "Web Application"
        B[React Frontend]
    end

    subgraph "Cloud Infrastructure (AWS/GCP/Azure)"
        C[Backend API <br> (Node.js/NestJS)]
        D[Playwright Worker <br> (Docker/K8s)]
        E[PostgreSQL DB]
        F[Redis Queue]
        G[S3 Artifact Storage]
    end

    A -- "Records actions, sends test JSON" --> C
    B -- "Manages tests, views results" --> C
    C -- "Enqueues test run job" --> F
    C -- "Stores/retrieves test data" --> E
    D -- "Dequeues test run job" --> F
    D -- "Executes test using Playwright" --> H{External Website}
    D -- "Uploads artifacts (screenshots, videos)" --> G
    D -- "Posts run status updates" --> C
    B -- "Views artifacts via signed URLs from Backend" --> G
```
