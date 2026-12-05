# RBAC CRUD

Express + MongoDB: rollar (`user`, `admin`) va postlar ustida CRUD.

## Işga tuşiriş

Kerak böladi: [Node.js](https://nodejs.org) 18 yoki undan yangi, Git, MongoDB (kompyuterda örnatilgan yoki bepul [MongoDB Atlas](https://www.mongodb.com/atlas) klasteri).

```bash
git clone https://github.com/mikecoderweb/RBAC-CRUD.git
cd RBAC-CRUD
npm install
cp .env.example .env
```

`.env` ni oçing: `MONGO_URI` va `JWT_SECRET` ni yozing. Kalit yaratiş:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Keyin:

```bash
npm start
```

Server `http://localhost:5000` da işga tuşadi.

> **Mac:** 5000-portni köpinça AirPlay Receiver band qiladi. `.env` da `PORT=5001` deb yozing va quyidagi manzillarda ham 5001 işlating.

## Endpoint'lar

| Endpoint | Kim uçun |
|---|---|
| `POST /auth/register`, `POST /auth/login` | hamma (`username`, `password`) |
| `GET /posts/public` | hamma |
| `POST /posts`, `GET /posts/me` | tizimga kirgan |
| `PUT /posts/:id`, `DELETE /posts/:id` | post egasi yoki admin |
| `GET /posts`, `PATCH /posts/:id/toggle-public` | admin |

Röyxatdan ötgan har kim `user` böladi. Admin rolini faqat bazada qölda bering (`users` kolleksiyasida `role: "admin"`), keyin qayta login qiling.

## Tekşiriş

```bash
curl -X POST http://localhost:5000/auth/register -H "Content-Type: application/json" \
  -d '{"username":"ali","password":"parol123"}'

# javobdagi token ni qo'ying
curl -X POST http://localhost:5000/posts -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" -d '{"title":"Salom","content":"Birinchi post"}'

curl http://localhost:5000/posts/public
```
