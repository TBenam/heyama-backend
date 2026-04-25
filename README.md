# Heyama Objects API

REST API NestJS for the Heyama object manager.

## Required environment variables

Copy `.env.example` in your hosting provider and set:

- `PORT`: API port, usually provided by the host.
- `MONGODB_URI`: MongoDB Atlas connection string.
- `SUPABASE_URL`: Supabase project URL.
- `SUPABASE_SERVICE_ROLE_KEY`: server-side key used for Storage upload/delete.
- `SUPABASE_BUCKET`: Storage bucket name.
- `CORS_ORIGINS`: comma-separated list of allowed frontend URLs.

Do not expose `SUPABASE_SERVICE_ROLE_KEY` in the frontend.

## Scripts

```bash
npm run build
npm run start:prod
npm run test -- --runInBand
```

## Endpoints

- `POST /objects`: create an object with `title`, `description`, and `image`.
- `GET /objects`: list objects.
- `GET /objects/:id`: get one object.
- `DELETE /objects/:id`: delete object and its Supabase image.
