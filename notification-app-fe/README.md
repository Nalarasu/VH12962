# Notification App (Frontend)

This is a small Vite + React TypeScript frontend demonstrating:
- Notifications page with pagination and filters
- Priority page with top N selection and priority scoring
- Uses the external API `http://4.224.186.213/evaluation-service/notifications`

Install and run:

```bash
cd notification-app-fe
npm install
npm run dev
```

Set `localStorage.setItem('token', '<your-token>')` in the browser console before using the UI.

Token format expected by the provided service: `Bearer <token>` — the service may require a real token.
