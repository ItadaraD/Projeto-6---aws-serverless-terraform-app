const AWS = require("aws-sdk");
const dynamo = new AWS.DynamoDB();

exports.main = async (event) => {
  const method = event.httpMethod;

  if (method === "GET") {
    const data = await dynamo.scan({
      TableName: process.env.TABLE_NAME
    }).promise();

    return {
      statusCode: 200,
      body: JSON.stringify(data.Items),
      headers: { "Access-Control-Allow-Origin": "*" }
    };
  }

  if (method === "POST") {
    const body = JSON.parse(event.body);

    await dynamo.putItem({
      TableName: process.env.TABLE_NAME,
      Item: {
        id: { S: Date.now().toString() },
        content: { S: body.content }
      }
    }).promise();

    return {
      statusCode: 201,
      body: JSON.stringify({ message: "Item criado" }),
      headers: { "Access-Control-Allow-Origin": "*" }
    };
  }

  return { statusCode: 405 };
};
