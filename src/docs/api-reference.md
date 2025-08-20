# API Reference

This document provides detailed information about the API endpoints available in the Enterprise Application.

## Authentication

All API requests require a valid JWT token for authentication. Include the token in the `Authorization` header as `Bearer <token>`.

## Error Handling

The API uses standard HTTP status codes to indicate success or failure of requests:
- `200 OK`: The request was successful.
- `400 Bad Request`: The request was invalid or cannot be served.
- `401 Unauthorized`: Authentication failed or user does not have permissions.
- `404 Not Found`: The requested resource could not be found.
- `500 Internal Server Error`: An error occurred on the server.

## Logging

API requests and errors are logged for monitoring and troubleshooting purposes. Logs include request details and error traces.

## Endpoints

### Users
- **GET /api/users**: Retrieve a list of users.
  - Response: `200 OK`
  - Error: `500 Internal Server Error`

- **POST /api/users**: Create a new user.
  - Request Body: `{ "username": "string", "email": "string", "password": "string" }`
  - Response: `201 Created`
  - Error: `400 Bad Request`, `500 Internal Server Error`

- **GET /api/users/{id}**: Retrieve a user by ID.
  - Path Parameter: `id` (integer)
  - Response: `200 OK`
  - Error: `404 Not Found`, `500 Internal Server Error`

- **PUT /api/users/{id}**: Update a user by ID.
  - Path Parameter: `id` (integer)
  - Request Body: `{ "username": "string", "email": "string", "profile_data": "object" }`
  - Response: `200 OK`
  - Error: `400 Bad Request`, `404 Not Found`, `500 Internal Server Error`

- **DELETE /api/users/{id}**: Delete a user by ID.
  - Path Parameter: `id` (integer)
  - Response: `204 No Content`
  - Error: `404 Not Found`, `500 Internal Server Error`

### Communities
- **GET /api/communities**: Retrieve a list of communities.
  - Response: `200 OK`
  - Error: `500 Internal Server Error`

- **POST /api/communities**: Create a new community.
  - Request Body: `{ "name": "string", "description": "string" }`
  - Response: `201 Created`
  - Error: `400 Bad Request`, `500 Internal Server Error`

- **GET /api/communities/{id}**: Retrieve a community by ID.
  - Path Parameter: `id` (integer)
  - Response: `200 OK`
  - Error: `404 Not Found`, `500 Internal Server Error`

- **PUT /api/communities/{id}**: Update a community by ID.
  - Path Parameter: `id` (integer)
  - Request Body: `{ "name": "string", "description": "string" }`
  - Response: `200 OK`
  - Error: `400 Bad Request`, `404 Not Found`, `500 Internal Server Error`

- **DELETE /api/communities/{id}**: Delete a community by ID.
  - Path Parameter: `id` (integer)
  - Response: `204 No Content`
  - Error: `404 Not Found`, `500 Internal Server Error`

### Topics
- **GET /api/topics**: Retrieve a list of topics.
  - Response: `200 OK`
  - Error: `500 Internal Server Error`

- **POST /api/topics**: Create a new topic.
  - Request Body: `{ "title": "string", "community_id": "integer" }`
  - Response: `201 Created`
  - Error: `400 Bad Request`, `500 Internal Server Error`

- **GET /api/topics/{id}**: Retrieve a topic by ID.
  - Path Parameter: `id` (integer)
  - Response: `200 OK`
  - Error: `404 Not Found`, `500 Internal Server Error`

- **PUT /api/topics/{id}**: Update a topic by ID.
  - Path Parameter: `id` (integer)
  - Request Body: `{ "title": "string" }`
  - Response: `200 OK`
  - Error: `400 Bad Request`, `404 Not Found`, `500 Internal Server Error`

- **DELETE /api/topics/{id}**: Delete a topic by ID.
  - Path Parameter: `id` (integer)
  - Response: `204 No Content`
  - Error: `404 Not Found`, `500 Internal Server Error`

### Posts
- **GET /api/posts**: Retrieve a list of posts.
  - Response: `200 OK`
  - Error: `500 Internal Server Error`

- **POST /api/posts**: Create a new post.
  - Request Body: `{ "content": "string", "topic_id": "integer" }`
  - Response: `201 Created`
  - Error: `400 Bad Request`, `500 Internal Server Error`

- **GET /api/posts/{id}**: Retrieve a post by ID.
  - Path Parameter: `id` (integer)
  - Response: `200 OK`
  - Error: `404 Not Found`, `500 Internal Server Error`

- **PUT /api/posts/{id}**: Update a post by ID.
  - Path Parameter: `id` (integer)
  - Request Body: `{ "content": "string" }`
  - Response: `200 OK`
  - Error: `400 Bad Request`, `404 Not Found`, `500 Internal Server Error`

- **DELETE /api/posts/{id}**: Delete a post by ID.
  - Path Parameter: `id` (integer)
  - Response: `204 No Content`
  - Error: `404 Not Found`, `500 Internal Server Error`

### Messages
- **GET /api/messages**: Retrieve a list of messages.
  - Response: `200 OK`
  - Error: `500 Internal Server Error`

- **POST /api/messages**: Send a new message.
  - Request Body: `{ "sender_id": "integer", "receiver_id": "integer", "content": "string" }`
  - Response: `201 Created`
  - Error: `400 Bad Request`, `500 Internal Server Error`

- **GET /api/messages/{id}**: Retrieve a message by ID.
  - Path Parameter: `id` (integer)
  - Response: `200 OK`
  - Error: `404 Not Found`, `500 Internal Server Error`

- **DELETE /api/messages/{id}**: Delete a message by ID.
  - Path Parameter: `id` (integer)
  - Response: `204 No Content`
  - Error: `404 Not Found`, `500 Internal Server Error`