## Usage Examples

### Login (to get token)
POST /api/auth/login
{
  "email": "admin@example.com",
  "password": "password"
}

Use header: Authorization: Bearer <token>

### Create post (Editor)
POST /api/posts
{
  "title": "Hello",
  "body": "World"
}

### Change role (Admin)
PUT /api/users/<userId>/role
{
  "role": "Editor"
}
