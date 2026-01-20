# Serverless App AWS (S3 + CloudFront + API Gateway)

## 📌 Visão Geral
Este projeto demonstra uma **arquitetura serverless de nível profissional** na AWS, combinando **S3**, **CloudFront** e **API Gateway**, com backend em **Lambda** e persistência em **DynamoDB**. Toda a infraestrutura é provisionada via **Terraform**, seguindo boas práticas de **segurança, escalabilidade e custo**.

O objetivo é servir como **projeto de portfólio**, evidenciando domínio de serviços AWS, Infraestrutura como Código (IaC) e design de sistemas distribuídos.

---

## 🎯 Objetivos
- Hospedar um **frontend estático** altamente disponível
- Expor uma **API REST serverless**
- Garantir **segurança por padrão** (least privilege, HTTPS, acesso privado ao S3)
- Automatizar infraestrutura com **Terraform**
- Manter baixo custo operacional

---

## 🧱 Arquitetura

```
Usuário
  │
  ▼
CloudFront (HTTPS + CDN)
  │
  ├── S3 (Frontend estático – acesso privado)
  │
  └── API Gateway (REST)
         │
         ▼
       Lambda (Node.js)
         │
         ▼
     DynamoDB
```

### Componentes
- **Amazon S3**: armazenamento do frontend (HTML/CSS/JS)
- **Amazon CloudFront**: CDN com HTTPS obrigatório
- **Amazon API Gateway**: exposição de endpoints REST
- **AWS Lambda**: lógica de negócio serverless
- **Amazon DynamoDB**: banco NoSQL
- **Terraform**: provisionamento da infraestrutura

---

## ⚙️ Funcionalidades

### Frontend
- Página web estática
- Consumo da API via JavaScript
- Exibição e criação de itens

### Backend (API)
| Método | Endpoint      | Descrição            |
|------|--------------|----------------------|
| GET  | /items       | Lista itens          |
| POST | /items       | Cria novo item       |
| GET  | /health      | Health check da API  |

### Modelo DynamoDB
- **id** (Partition Key)
- **createdAt**
- **content**

---

## 🔐 Segurança
- S3 com **Block Public Access habilitado**
- CloudFront com **Origin Access Control (OAC)**
- HTTPS obrigatório
- IAM com **princípio do menor privilégio**
- CORS configurado no API Gateway

---

## 📂 Estrutura do Repositório

```
serverless-app-aws/
│
├── frontend/
│   ├── index.html
│   ├── app.js
│   └── styles.css
│
├── backend/
│   └── lambda/
│       └── handler.js
│
├── terraform/
│   ├── provider.tf
│   ├── s3.tf
│   ├── cloudfront.tf
│   ├── api-gateway.tf
│   ├── lambda.tf
│   ├── dynamodb.tf
│   ├── iam.tf
│   └── outputs.tf
│
└── README.md
```

---

## 🚀 Como Executar (alto nível)
1. Configurar credenciais AWS
2. Inicializar Terraform
3. Provisionar infraestrutura
4. Buildar e subir frontend no S3
5. Acessar aplicação via CloudFront

---

## 📈 Possíveis Evoluções
- Autenticação com Cognito (JWT)
- CI/CD com GitHub Actions
- Custom Domain + ACM
- Observabilidade com CloudWatch
- WAF no CloudFront

---

## 🧠 O que este projeto demonstra
- Arquitetura serverless moderna
- Uso de CDN em produção
- Infraestrutura como código
- Segurança em camadas
- Separação clara de responsabilidades

---

📎 **Projeto desenvolvido para fins de estudo e portfólio profissional.**

