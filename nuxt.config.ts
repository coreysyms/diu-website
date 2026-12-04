import { readFileSync } from 'node:fs'

const redirects = JSON.parse(readFileSync(new URL('./301.json', import.meta.url), 'utf8')) as { from: string, to: string }[]

const routeRules: Record<string, Record<string, unknown>> = {
  '/**': {
    headers: {
      'X-Frame-Options': 'SAMEORIGIN',
      'X-Content-Type-Options': 'nosniff',
      'X-XSS-Protection': '1; mode=block',
      'Strict-Transport-Security': 'max-age=15552000; includeSubDomains',
      'X-Download-Options': 'noopen',
      'Cache-Control': 'public, max-age=1800'
    }
  },
  '/api/**': {
    headers: {
      'Cache-Control': 'no-store'
    }
  }
}

for (const rule of redirects) {
  routeRules[rule.from] = { redirect: { to: rule.to, statusCode: 301 } }
}

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: true,
  router: {
    options: {
      sensitive: true
    }
  },
  css: ['~/assets/css/app.css'],
  routeRules,
  runtimeConfig: {
    sendgridApiKey: process.env.SENDGRID_API_KEY,
    googlePrivateKey: process.env.GOOGLE_PRIVATE_KEY,
    googleAccount: process.env.GOOGLE_ACCOUNT,
    googleImpersonate: process.env.GOOGLE_IMPERSONATE,
    googleSpreadsheetId: process.env.GOOGLE_SPREADSHEET_ID,
    contentfulSpaceId: process.env.CTF_SPACE_ID,
    contentfulAccessToken: process.env.CTF_CDA_ACCESS_TOKEN,
    contentfulPreviewToken: process.env.CTF_CDA_ACCESS_TOKEN_PREVIEW_API,
    public: {
      salesforceApi: process.env.AWS_SALESFORCE_API || ''
    }
  }
})
