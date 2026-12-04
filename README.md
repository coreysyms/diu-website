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

## Deploy

Pushes and pull requests run the build. A push to `main` also deploys a fresh Elastic Beanstalk environment in AWS GovCloud `us-gov-west-1`:

- Application: `diu-website`
- Environment: `diu-website-prod`
- Platform: the current Amazon Linux 2023 Node.js 26 stack
- URL: `diu-website.us-gov-west-1.elasticbeanstalk.com`

The workflow builds on GitHub, then uploads only the Nitro output. The instance starts `node .output/server/index.mjs`. Runtime config is read from Elastic Beanstalk environment properties (`NUXT_SENDGRID_API_KEY`, `NUXT_GOOGLE_PRIVATE_KEY`, `NUXT_GOOGLE_ACCOUNT`, `NUXT_GOOGLE_IMPERSONATE`, `NUXT_GOOGLE_SPREADSHEET_ID`, `NUXT_CONTENTFUL_SPACE_ID`, `NUXT_CONTENTFUL_ACCESS_TOKEN`, `NUXT_CONTENTFUL_PREVIEW_TOKEN`, `NUXT_PUBLIC_SALESFORCE_API`). Set the same names as GitHub Actions secrets when they should be applied on deploy. Empty secrets are left unset.

GitHub authenticates with OIDC. In the GovCloud account, create an IAM OIDC provider for `token.actions.githubusercontent.com` (audience `sts.amazonaws.com`) and a role whose trust policy allows `repo:coreysyms/diu-website:ref:refs/heads/main`. Give that role Elastic Beanstalk and S3 deploy permissions, plus `iam:PassRole` on `aws-elasticbeanstalk-ec2-role` and `aws-elasticbeanstalk-service-role`. Store the role ARN (`arn:aws-us-gov:iam::...:role/...`) in the `AWS_ROLE_TO_ASSUME` repository secret.
