import { createClient } from 'contentful'

export function contentfulClient () {
  const config = useRuntimeConfig()
  return createClient({
    space: config.contentfulSpaceId,
    accessToken: config.contentfulAccessToken
  })
}

export function contentfulPreviewClient () {
  const config = useRuntimeConfig()
  return createClient({
    space: config.contentfulSpaceId,
    accessToken: config.contentfulPreviewToken,
    host: 'preview.contentful.com'
  })
}
