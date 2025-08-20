provider "aws" {
  region = "us-west-2"
}

resource "aws_instance" "app_server" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"

  tags = {
    Name = "EnterpriseAppServer"
  }
}

resource "aws_s3_bucket" "terraform_state" {
  bucket = "enterprise-app-terraform-state"
  acl    = "private"
}
