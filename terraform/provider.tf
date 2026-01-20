terraform {
required_version = ">= 1.5.0"


required_providers {
aws = {
source = "hashicorp/aws"
version = "~> 5.0"
    }
  }
}



# Região explícita evita erros silenciosos em ambientes diferentes
provider "aws" {
region = var.aws_region
}