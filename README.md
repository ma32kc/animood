
# AniMood — Anime Diary with Emotion-Based Recommendations

AniMood is a fullstack web application that allows anime fans to log their emotional impressions after watching episodes or arcs, analyze their emotional patterns with AI, and receive personalized anime recommendations based on moods — not just genres or ratings.

## Project structure

```
/backend   → Laravel 12 REST API
/frontend  → React 19 + Vite + TailwindCSS (planned)
/README.md → Project overview
```

---

## Backend

### Tech stack

- Laravel 12
- PHP 8.3
- Sanctum (API token auth)
- OpenAI API (GPT-4o)
- Shikimori public API
- Swagger (OpenAPI) documentation

### Features

✅ Anime import from Shikimori  
✅ Logging emotions for episodes  
✅ AI-based comments on episode logs  
✅ AI-based anime recommendations  
✅ Profile with emotional stats and personality  
✅ Top anime per mood  
✅ Recommendation history  
✅ Shikimori sync command (score, status, episodes)

### API Docs

- Available at: `http://localhost:8000/api/documentation` (Swagger UI)
- `storage/api-docs/api-docs.json` → OpenAPI spec (for frontend / Postman)

### Run locally

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate

php artisan migrate
php artisan serve
```

### Shikimori sync

```bash
php artisan anime:sync-shikimori
```

---

## Frontend

### Tech stack

- React 19
- Vite
- Tailwind CSS
- OpenAPI client (planned)

### Setup

```bash
cd frontend
npm install
npm run dev
```

### Planned features

✅ Browse anime catalog  
✅ Log episodes and moods  
✅ View emotional profile & stats  
✅ View recommendation history  
✅ Re-run recommendations  
✅ AI comments on episode logs  
✅ Dark/light theme  

---

## Deployment checklist

✅ CORS configured  
✅ Sanctum tokens working in prod  
✅ OpenAI limits monitored  
✅ Shikimori sync in CRON (daily)  
✅ Error handling → no 500s in prod  

---

## Roadmap

✅ MVP v1 → Done  
⏳ Frontend integration  
⏳ User favorites  
⏳ Genres support  
⏳ Episodes watched stats  
⏳ Personality profile v2 (extended AI summary)  

---

## License

MIT License — see [LICENSE](LICENSE)

---

## Contact

AniMood Team  
[ support@animood.app ]
