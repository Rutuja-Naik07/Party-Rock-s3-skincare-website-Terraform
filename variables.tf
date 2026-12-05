variable "aws_region" {
  description = "AWS region to deploy to (ap-south-1 = Mumbai)"
  type        = string
  default     = "ap-south-1"
}

variable "bucket_name" {
  description = "Globally unique S3 bucket name (lowercase letters, numbers, hyphens only)"
  type        = string

  validation {
    condition     = can(regex("^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$", var.bucket_name))
    error_message = "Bucket name must be 3-63 chars: lowercase letters, numbers and hyphens."
  }
}

variable "project_name" {
  description = "Project tag value"
  type        = string
  default     = "rutuja-naik-skincare-mentor"
}
