# RBAC CRUD

Express + MongoDB: rollar (`user`, `admin`) va postlar ustida CRUD.

## Ishga tushirish

Kerak bo'ladi: [Node.js](https://nodejs.org) 18 yoki undan yangi, Git, MongoDB (kompyuterda o'rnatilgan yoki bepul [MongoDB Atlas](https://www.mongodb.com/atlas) klasteri).

```bash
git clone https://github.com/mikecoderweb/RBAC-CRUD.git
cd RBAC-CRUD
npm install
cp .env.example .env
```

`.env` ni oching: `MONGO_URI` va `JWT_SECRET` ni yozing. Kalit yaratish:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Keyin:

```bash
npm start
```

Server `http://localhost:5000` da ishga tushadi.

> **Mac:** 5000-portni ko'pincha AirPlay Receiver band qiladi. `.env` da `PORT=5001` deb yozing va quyidagi manzillarda ham 5001 ishlating.

## Endpoint'lar

| Endpoint | Kim uchun |
|---|---|
| `POST /auth/register`, `POST /auth/login` | hamma (`username`, `password`) |
| `GET /posts/public` | hamma |
| `POST /posts`, `GET /posts/me` | tizimga kirgan |
| `PUT /posts/:id`, `DELETE /posts/:id` | post egasi yoki admin |
| `GET /posts`, `PATCH /posts/:id/toggle-public` | admin |

Ro'yxatdan o'tgan har kim `user` bo'ladi. Admin rolini faqat bazada qo'lda bering (`users` kolleksiyasida `role: "admin"`), keyin qayta login qiling.

## Tekshirish

```bash
curl -X POST http://localhost:5000/auth/register -H "Content-Type: application/json" \
  -d '{"username":"ali","password":"parol123"}'

# javobdagi token ni qo'ying
curl -X POST http://localhost:5000/posts -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" -d '{"title":"Salom","content":"Birinchi post"}'

curl http://localhost:5000/posts/public
```
