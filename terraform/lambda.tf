resource "aws_lambda_function" "items_lambda" {
  function_name = "items-handler"
  runtime       = "nodejs18.x"
  handler       = "handler.main"
  role          = aws_iam_role.lambda_role.arn

  filename         = "lambda.zip"
  source_code_hash = filebase64sha256("lambda.zip")

  environment {
    variables = {
      TABLE_NAME = aws_dynamodb_table.items_table.name
    }
  }
}
