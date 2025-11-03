# Backend (Express + MongoDB)

## Environment
Create a `.env` file with:

```
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/institute_docs
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_ORIGIN=http://localhost:5173
UPLOAD_DIR=uploads
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
```

## Scripts
- `npm run dev` — start with nodemon
- `npm start` — start production
- `npm run seed:admin` — create default admin user

## Folders
- `src/routes` — `auth`, `documents`
- `src/models` — `User`, `Document`
- `src/middleware` — `auth`
- `src/lib` — `db`
- `src/scripts` — `seedAdmin`


