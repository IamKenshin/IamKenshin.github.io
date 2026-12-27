# Interactive resume

React + TypeScript + Vite front end, hosted on GitHub Pages.

## Run it
    npm install
    npm run dev      # local site
    npm test
    npm run build    # output in dist/

## Edit the content
All text is in `src/data/resume.ts`. To add a photo or project image, put the file in
`public/` and set `photo` or `image` to its file name, for example `photo: 'me.jpg'`.

## Deploy
1. Create a repository (`IamKenshin.github.io` serves the site at the root) and push this folder to `main`.
2. In the repository, go to Settings > Pages and set Source to **GitHub Actions**.

## Connect the backend
Until `VITE_API_URL` is set, the form and chat run in preview mode and send nothing.
Set it in Settings > Secrets and variables > Actions > Variables (or `.env.local` for local work),
then redeploy. It is built into the public site, so it must never hold a secret.

| Endpoint | Request JSON | Success response |
|---|---|---|
| `POST /contact` | `{ name, email, phone, message, website }` | any 2xx |
| `POST /chat` | `{ message }` | `{ "reply": "..." }` |

The server should:
- use HTTPS and allow your site's origin with CORS (including `OPTIONS` preflight)
- keep the recipient email, mail credentials and model API key in its own settings
- set the sender's address as `Reply-To`, sending from your own domain
- validate input again, rate limit both endpoints and cap model spending
- drop contact messages where `website` is filled (spam trap)
