export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const client = body?.preview ? contentfulPreviewClient() : contentfulClient()
  return client.getEntries(body?.query || {})
})
