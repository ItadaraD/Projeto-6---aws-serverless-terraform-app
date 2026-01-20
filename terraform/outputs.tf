
# Região

output "region" {
  description = "Região AWS utilizada"
  value       = var.aws_region
}


# CloudFront URL (Frontend)

output "cloudfront_distribution_id" {
  description = "ID da distribuição CloudFront"
  value       = aws_cloudfront_distribution.frontend_cdn.id
}

# API Gateway URL

output "api_url" {
  description = "Endpoint base da HTTP API"
  value       = aws_apigatewayv2_api.http_api.api_endpoint
}

# Bucket S3 (referência)

output "frontend_bucket_name" {
  description = "Nome do bucket S3 do frontend"
  value       = aws_s3_bucket.frontend.bucket
}
