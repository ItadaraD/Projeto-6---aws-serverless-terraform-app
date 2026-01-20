variable "aws_region" {
description = "Região AWS onde os recursos serão criados"
type = string
default = "us-east-1"
}


variable "project_name" {
description = "Nome do projeto para padronização de recursos"
type = string
default = "serverless-portfolio-app"
}


variable "environment" {
description = "Ambiente do projeto (dev, prod)"
type = string
default = "dev"
}