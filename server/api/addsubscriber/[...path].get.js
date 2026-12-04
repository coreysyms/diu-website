import client from '@sendgrid/client'

export default defineEventHandler(async (event) => {
  setHeader(event, 'Access-Control-Allow-Origin', 'https://diu.mil')

  const config = useRuntimeConfig()
  const rawPath = getRouterParam(event, 'path') || ''
  const path = Array.isArray(rawPath) ? rawPath.join('/') : rawPath
  const selections = decodeURIComponent(path).split('/')
  const addEmail = selections[0] || ''
  const toLists = selections[1] || ''
  const addFirstName = selections[2] || ''
  const addLastName = selections[3] || ''
  const addCompanyName = selections[4] || ''
  const addTaggedInterests = selections[5] || ''

  if (addEmail === '') {
    setResponseStatus(event, 300)
    return ''
  }

  if (!config.sendgridApiKey) {
    setResponseStatus(event, 500)
    return { error: 'Server configuration missing' }
  }

  client.setApiKey(config.sendgridApiKey)

  const data = {
    list_ids: toLists.split(','),
    contacts: [
      {
        email: addEmail,
        first_name: addFirstName,
        last_name: addLastName,
        custom_fields: {
          e3_T: addCompanyName,
          e10_T: addTaggedInterests,
          e9_T: 'DIU Website'
        }
      }
    ]
  }

  try {
    const [response] = await client.request({
      url: '/v3/marketing/contacts',
      method: 'PUT',
      body: data
    })
    setResponseStatus(event, response.statusCode || 200)
    return response.body || ''
  } catch (error) {
    console.error(error)
    setResponseStatus(event, 500)
    return { error: 'Unable to add subscriber' }
  }
})
