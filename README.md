# Rutuja Naik's Skincare Mentor AI - S3 Static Website (Terraform)

## Prerequisites
1. Terraform >= 1.3 installed (`terraform -version`)
2. AWS CLI configured (`aws configure`) with an IAM user/role that can manage S3
3. A globally unique bucket name

## Steps
1. `cp terraform.tfvars.example terraform.tfvars` and edit `bucket_name`
2. `terraform init`
3. `terraform validate`
4. `terraform plan`
5. `terraform apply`  (type `yes`)
6. Open the `website_url` output in your browser

## Edit the website
- Open `website/js/script.js` and check `PARTYROCK_URL` points to your app
- Re-run `terraform apply` after any change - changed files are re-uploaded automatically

## Cleanup (avoid charges)
`terraform destroy`  (type `yes`)

## Notes
- S3 website endpoints are HTTP only. For HTTPS and a custom domain, add CloudFront + ACM later.
- The bucket is public by design (website hosting). Never put private files in `website/`.
- PartyRock apps cannot be copied into S3: PartyRock runs on AWS Bedrock inside partyrock.aws. This site links to your app and also has a small built-in routine builder.
