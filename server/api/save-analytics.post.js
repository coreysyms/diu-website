import { GoogleSpreadsheet } from 'google-spreadsheet'
import { JWT } from 'google-auth-library'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()

  if (!config.googlePrivateKey || !config.googleAccount) {
    console.error('Missing Environment Variables!')
    setResponseStatus(event, 500)
    return { error: 'Server configuration missing' }
  }

  try {
    const data = await readBody(event)
    const formattedKey = Buffer.from(config.googlePrivateKey || '', 'base64').toString('utf8')
    const auth = new JWT({
      email: config.googleAccount,
      key: formattedKey,
      scopes: ['https://www.googleapis.com/auth/spreadsheets']
    })
    const doc = new GoogleSpreadsheet(config.googleSpreadsheetId, auth)
    await doc.loadInfo()
    const sheet = doc.sheetsByIndex[0]

    const xff = getRequestHeader(event, 'x-forwarded-for')
    const userIp = xff ? xff.split(',')[0].trim() : getRequestIP(event) || ''
    const userAgent = getRequestHeader(event, 'user-agent') || ''

    let city = 'Unknown'
    let state = 'Unknown'
    let country = 'Unknown'
    let isp = 'Unknown'
    try {
      const geo = await $fetch(`https://ipapi.co/${userIp}/json/`)
      city = geo.city || 'Unknown'
      state = geo.region || 'Unknown'
      country = geo.country_name || 'Unknown'
      isp = geo.org || 'Unknown'
    } catch (error) {
      console.error('Geo lookup failed')
    }

    const isMobileServerSide = /Android|iPhone|iPad|iPod/i.test(userAgent)
    const botKeywords = [
      'amazon', 'google cloud', 'microsoft corporation', 'digitalocean',
      'datacenter', 'm247', 'ovh', 'linode', 'headless'
    ]
    const ispLower = isp.toLowerCase()
    const uaLower = userAgent.toLowerCase()
    const isBot = botKeywords.some(keyword => ispLower.includes(keyword) || uaLower.includes(keyword)) ? 'Yes' : 'No'

    await sheet.addRow({
      'Session ID': data.sessionId,
      'Bot Detected': isBot,
      'Event Type': data.eventType,
      'Timestamp': new Date().toISOString(),
      'IP Address': userIp,
      'City': city,
      'State': state,
      'Country': country,
      'ISP': isp,
      'Is Mobile': isMobileServerSide ? 'Yes' : 'No',
      'User Agent': userAgent,
      'Language': getRequestHeader(event, 'accept-language') || '',
      'Submitted Text': data.submittedText || ''
    })

    return { status: 'success' }
  } catch (error) {
    console.error('FULL CRASH LOG:', error)
    setResponseStatus(event, 500)
    return { error: error.message }
  }
})
