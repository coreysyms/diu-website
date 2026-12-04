# DIU website

Nuxt 4 site for DIU. Requires Node 26.

```bash
npm install
cp .env.example .env
npm run dev
```

Production:

```bash
npm run build
npm start
```

Page content is loaded on the server from the public S3 JSON files (`diu-navigation.json`, `diu-landing-pages.json`, `diu-latest.json`) plus the Salesforce open-solicitations API. Secrets belong in `.env` and are not committed.
