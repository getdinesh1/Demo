# Infrastructure

This directory contains infrastructure-as-code (IaC) definitions for deploying EchoTest.

## Tools

- **Provisioning**: Terraform
- **Orchestration**: Kubernetes (K8s)

## Structure

- `terraform/`: Contains Terraform scripts for provisioning cloud resources (e.g., K8s cluster, database, S3 bucket).
- `kubernetes/`: Contains Kubernetes manifests for deploying the application components (backend, frontend, workers).
