# This Dockerfile can be used to create an image with infrastructure tools
# like Terraform and kubectl, for use in CI/CD pipelines.

FROM hashicorp/terraform:1.3.7

# Install kubectl
RUN apk --no-cache add curl \
    && curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl" \
    && install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl \
    && rm kubectl

# Set a working directory
WORKDIR /infra

# The entrypoint could be customized to run terraform or kubectl commands
CMD ["terraform", "version"]
