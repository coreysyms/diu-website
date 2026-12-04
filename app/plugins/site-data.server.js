function applyAois (site, payload) {
  if (!payload) {
    site.aois.value = []
    return
  }

  if (payload.statusCode && payload.statusCode === '200' && !payload.errorType) {
    if (Array.isArray(payload.body?.result)) {
      site.aois.value = payload.body.result.filter(obj => obj.number !== 'PROJ00630')
      return
    }
  }

  if (payload.result) {
    try {
      const parsed = JSON.parse(payload.result)
      if (Array.isArray(parsed)) {
        site.aois.value = parsed
        return
      }
    } catch (error) {
      console.error('SALESFORCE parse error ' + error)
    }
  }

  site.aois.value = []
}

export default defineNuxtPlugin(async () => {
  const site = useSiteData()
  const config = useRuntimeConfig()

  const [navigation, posts, latestPosts, aois] = await Promise.all([
    $fetch('https://s3.us-gov-west-1.amazonaws.com/publicdocs.diu.mil/diu-navigation.json').catch((error) => {
      console.error('navigation error ' + error)
      return []
    }),
    $fetch('https://s3.us-gov-west-1.amazonaws.com/publicdocs.diu.mil/diu-landing-pages.json').catch((error) => {
      console.error('pages error ' + error)
      return []
    }),
    $fetch('https://s3.us-gov-west-1.amazonaws.com/publicdocs.diu.mil/diu-latest.json').catch((error) => {
      console.error('latest error ' + error)
      return []
    }),
    $fetch(config.public.salesforceApi).catch((error) => {
      console.error('SALESFORCE error ' + error)
      return null
    })
  ])

  if (Array.isArray(navigation)) {
    navigation.forEach((navSet) => {
      if (navSet.fields?.label === 'header') site.headerNav.value = navSet.fields.pages
      if (navSet.fields?.label === 'footer') site.footerNav.value = navSet.fields.pages
    })
  }

  site.pages.value = posts
  site.latest.value = latestPosts
  applyAois(site, aois)
})
