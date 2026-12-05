output "website_url" {
  description = "Open this URL in your browser (HTTP)"
  value       = "http://${aws_s3_bucket_website_configuration.site.website_endpoint}"
}

output "bucket_name" {
  value = aws_s3_bucket.site.id
}
